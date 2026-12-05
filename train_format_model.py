import os
import glob
import PyPDF2
import pandas as pd
import json
import pickle
import re
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

def extract_text_from_pdf(filepath):
    text = ""
    try:
        reader = PyPDF2.PdfReader(filepath)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
    except Exception as e:
        print(f"Error reading {filepath}: {e}")
    return text

def extract_features(text):
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    num_lines = len(lines)
    
    if num_lines == 0:
        return {
            "bullet_point_count": 0,
            "avg_line_length": 0,
            "num_lines": 0,
            "section_header_count": 0
        }
    
    # Count bullet points
    bullet_patterns = [r'^[•\-\*]', r'^\d+\.', r'^[a-zA-Z]\)']
    bullet_count = 0
    for line in lines:
        for pat in bullet_patterns:
            if re.match(pat, line):
                bullet_count += 1
                break
                
    # Average line length in words
    total_words = sum(len(line.split()) for line in lines)
    avg_line_length = total_words / num_lines
    
    # Section header presence (heuristic: short lines with keywords or ALL CAPS)
    section_keywords = [
        "education", "experience", "work history", "skills", 
        "projects", "certifications", "achievements", "summary", "profile",
        "objective", "publications", "languages"
    ]
    section_count = 0
    for line in lines:
        lower_line = line.lower()
        if len(line.split()) <= 4:
            if any(kw == lower_line for kw in section_keywords) or line.isupper():
                section_count += 1

    return {
        "bullet_point_count": bullet_count,
        "avg_line_length": avg_line_length,
        "num_lines": num_lines,
        "section_header_count": section_count
    }

def main():
    print("Starting format model training...")
    
    base_dir = "format_training_data"
    categories = {"paragraph": 0, "structured": 1}
    
    data = []
    
    for category, label in categories.items():
        folder_path = os.path.join(base_dir, category)
        if not os.path.exists(folder_path):
            print(f"Warning: {folder_path} does not exist.")
            continue
            
        pdf_files = glob.glob(os.path.join(folder_path, "*.pdf"))
        print(f"Found {len(pdf_files)} files in {category}")
        
        for file in pdf_files:
            text = extract_text_from_pdf(file)
            if not text.strip():
                print(f"Skipping empty/unreadable file {file}")
                continue
                
            features = extract_features(text)
            features["label"] = label
            data.append(features)
            
    if not data:
        print("Error: No data extracted. Ensure training files exist in format_training_data/.")
        return
        
    df = pd.DataFrame(data)
    print(f"Extracted features for {len(df)} resumes.")
    
    # Assuming very small dataset (e.g. 10 files), we might not want to train_test_split natively and fail if classes don't match
    # But usually it's fine.
    X = df.drop(columns=["label"])
    y = df["label"]
    
    # Save the features layout
    feature_columns = X.columns.tolist()
    with open("format_features.json", "w") as f:
        json.dump(feature_columns, f)
        
    if len(df) < 5:
        print("Dataset too small for formal train/test split. Training on all data.")
        X_train, y_train = X, y
    else:
        try:
            X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, stratify=y, random_state=42)
        except ValueError:
            # Fallback if stratify fails due to few samples
            X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
            
    model = RandomForestClassifier(n_estimators=50, random_state=42)
    model.fit(X_train, y_train)
    
    if len(df) >= 5:
        accuracy = model.score(X_test, y_test)
        print(f"Model Accuracy on Test Set: {accuracy * 100:.2f}%")
        
    with open("format_model.pkl", "wb") as f:
        pickle.dump(model, f)
        
    print("Successfully saved format_model.pkl and format_features.json.")

if __name__ == "__main__":
    main()
