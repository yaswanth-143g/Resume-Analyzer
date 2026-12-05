import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import pickle
import os
import sys
import json
import ast

def clean_skills(skill_str):
    if pd.isna(skill_str):
        return ""
    try:
        # Assuming the string looks like "['Skill 1', 'Skill 2']"
        skills_list = ast.literal_eval(skill_str)
        if isinstance(skills_list, list):
            return ", ".join([str(s).strip() for s in skills_list])
        return str(skill_str)
    except:
        return str(skill_str)

def main():
    print("Starting Fresher Score model training...")
    
    if not os.path.exists("fresher_resume_dataset.csv"):
        print("ERROR: fresher_resume_dataset.csv not found.")
        sys.exit(1)
        
    df_full = pd.read_csv("fresher_resume_dataset.csv")
    
    # Target feature
    target = "matched_score"
    if target not in df_full.columns:
        print(f"ERROR: Target column '{target}' not found!")
        sys.exit(1)
        
    df_full[target] = df_full[target] * 100
    
    # We will primarily use skills for this simple regressor
    if "skills" not in df_full.columns:
        print("ERROR: 'skills' column not found!")
        sys.exit(1)
        
    # Clean the string representations of lists into comma-separated strings
    df_full["skills_clean"] = df_full["skills"].apply(clean_skills)
    
    # We will extract dummy variables for the top 50 most common skills
    skills_dummies = df_full["skills_clean"].str.get_dummies(sep=", ")
    
    # To avoid having too many sparse features, maybe just take top 30-50 skills by frequency
    skill_frequencies = skills_dummies.sum().sort_values(ascending=False)
    top_skills = skill_frequencies.head(50).index.tolist()
    
    X = skills_dummies[top_skills]
    y = df_full[target]
    
    # Save the feature columns layout for the app inference mapping
    feature_columns = X.columns.tolist()
    with open("fresher_features.json", "w") as f:
        json.dump(feature_columns, f)
        
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)
    
    accuracy = model.score(X_test, y_test)
    print(f"Model R2 Accuracy on Test Set: {accuracy:.4f}")
    
    with open("fresher_model.pkl", "wb") as f:
        pickle.dump(model, f)
        
    print("Successfully trained and saved fresher_model.pkl and fresher_features.json.")

if __name__ == "__main__":
    main()
