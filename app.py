from flask import Flask, render_template, request, session, flash, redirect, url_for
import PyPDF2
import os
import datetime
import re
import pickle
import json
import pandas as pd
import numpy as np
import ssl
from pymongo import MongoClient
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, static_folder='statics')
app.secret_key = 'ailaunchpad_secret_key_2024'

# Always define these so routes don't crash if DB is unavailable
users_collection = None
history_collection = None

try:
    MONGO_URI = "mongodb+srv://23se02ml230_db_user:rGWKRMnhNQfg7Rei@cluster0.jtvhstm.mongodb.net/?appName=Cluster0"
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=5000,
        tls=True,
        tlsAllowInvalidCertificates=True
    )
    # Force a connection check
    client.admin.command('ping')
    db = client['ai_mentor_db']
    users_collection = db['users']
    history_collection = db['history']
    print("MongoDB connected successfully.")
except Exception as e:
    print(f"Failed to connect to MongoDB: {e}")

# ML Model Loading
model = None
feature_columns = []
format_model = None
format_feature_columns = []
fresher_model = None
fresher_feature_columns = []

try:
    if os.path.exists("model.pkl") and os.path.exists("model_features.json"):
        with open("model.pkl", "rb") as f:
            model = pickle.load(f)
        with open("model_features.json", "r") as f:
            feature_columns = json.load(f)
        print("ML Model and Features Loaded Successfully")
    else:
        print("ML Model or Features file not found. Falling back to heuristic scoring.")
        
    if os.path.exists("format_model.pkl") and os.path.exists("format_features.json"):
        with open("format_model.pkl", "rb") as f:
            format_model = pickle.load(f)
        with open("format_features.json", "r") as f:
            format_feature_columns = json.load(f)
        print("Format ML Model Loaded Successfully")
    else:
        print("Format ML Model or Features file not found.")

    if os.path.exists("fresher_model.pkl") and os.path.exists("fresher_features.json"):
        with open("fresher_model.pkl", "rb") as f:
            fresher_model = pickle.load(f)
        with open("fresher_features.json", "r") as f:
            fresher_feature_columns = json.load(f)
        print("Fresher ML Model Loaded Successfully")
    else:
        print("Fresher ML Model or Features file not found.")
except Exception as e:
    print(f"Error loading ML model: {e}")


# ---------- ROUTES ----------
@app.route("/interview")
def interview():
    return render_template("interview.html")

@app.route("/results")
def results():
    return render_template("results.html")

@app.route("/history")
def history():
    if 'user_email' not in session:
        return redirect(url_for('login'))
        
    user_email = session['user_email']
    # Fetch user's records ordered by timestamp descending
    try:
        records = list(history_collection.find({"email": user_email}).sort("timestamp", -1))
    except Exception as e:
        print(f"Failed to fetch history: {e}")
        records = []
        
    return render_template("history.html", records=records)

@app.route("/login", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email")
        password = request.form.get("password")

        if users_collection is None:
            flash("Database is currently unavailable. Please try again later.", "error")
            return redirect(url_for('login'))

        try:
            user = users_collection.find_one({"email": email})
        except Exception as e:
            print(f"Login DB error: {e}")
            flash("Database error during login. Please try again.", "error")
            return redirect(url_for('login'))

        if user and check_password_hash(user['password'], password):
            # Login successful
            session['user_email'] = user['email']
            session['user_name'] = user['fullname']
            return redirect(url_for('index'))
        else:
            flash("Invalid email or password.", "error")
            return redirect(url_for('login'))

    return render_template("login.html")

@app.route("/jobs")
def jobs():
    return render_template("job.html")

@app.route("/register", methods=["GET", "POST"])
def register():
    if request.method == "POST":
        fullname = request.form.get("fullname")
        email = request.form.get("email")
        password = request.form.get("password")

        if users_collection is None:
            flash("Database is currently unavailable. Please try again later.", "error")
            return redirect(url_for('register'))

        try:
            # Check if user already exists
            if users_collection.find_one({"email": email}):
                flash("Email already exists. Please login.", "error")
                return redirect(url_for('register'))

            hashed_password = generate_password_hash(password)

            # Insert new user
            users_collection.insert_one({
                "fullname": fullname,
                "email": email,
                "password": hashed_password
            })

            flash("Registration successful! Please login.", "success")
            return redirect(url_for('login'))
        except Exception as e:
            print(f"Register DB error: {e}")
            flash("Database error during registration. Please try again.", "error")
            return redirect(url_for('register'))

    return render_template("register.html")

@app.route("/logout")
def logout():
    session.clear()
    flash("You have been successfully logged out.", "success")
    return redirect(url_for('login'))


# ---------- FUNCTIONS ----------
def extract_text(file):
    text = ""
    try:
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text
    except Exception as e:
        print(f"PDF extraction error: {e}")
        text = ""
    return text

def detect_level(text):
    experience_keywords = [
        "experience", "worked at", "company",
        "years", "internship", "professional experience"
    ]
    if any(word in text.lower() for word in experience_keywords):
        return "Experienced"
    else:
        return "Fresher"

def analyze_format(text):
    sections = {
        "Profile Summary": ["summary", "profile", "objective"],
        "Education": ["education", "academic qualifications"],
        "Skills": ["skills", "technical skills"],
        "Projects": ["project", "projects"],
        "Experience": ["experience", "work experience"],
        "Internships": ["internship", "internships"],
        "Certifications": ["certification", "certifications"],
        "Achievements": ["achievement", "achievements"],
        "Contact Info": ["email", "phone", "contact"]
    }

    found = []
    missing = []
    text_lower = text.lower()
    for section, keywords in sections.items():
        if any(word in text_lower for word in keywords):
            found.append(section)
        else:
            missing.append(section)

    word_count = len(text.split())
    return found, missing, word_count

def get_ml_score(text):
    if model is None or not feature_columns:
        return None

    text_lower = text.lower()
    
    # Initialize feature dictionary with 0
    input_data = {col: 0 for col in feature_columns}

    # 1. Extract Experience Years (Approximation)
    exp_match = re.search(r'(\d+)\+?\s*(?:year|yr)', text_lower)
    if exp_match:
        input_data["Experience (Years)"] = int(exp_match.group(1))
    
    # 2. Extract Projects Count (Approximation)
    project_keywords = ["project", "developed", "built", "implemented"]
    proj_count = sum(1 for word in project_keywords if word in text_lower)
    input_data["Projects Count"] = min(proj_count, 10) # Cap at 10

    # 3. Extract Skills
    skills_to_check = [
        "C++", "Cybersecurity", "Deep Learning", "Ethical Hacking", 
        "Java", "Linux", "Machine Learning", "NLP", "Networking", 
        "Python", "Pytorch", "React", "SQL", "TensorFlow"
    ]
    for skill in skills_to_check:
        if skill.lower() in text_lower:
            input_data[skill] = 1

    # 4. Extract Education
    edu_map = {
        "Education_PhD": ["phd", "doctor of philosophy"],
        "Education_MBA": ["mba", "master of business"],
        "Education_M.Tech": ["m.tech", "master of technology", "mtech"],
        "Education_B.Tech": ["b.tech", "bachelor of technology", "btech"],
        "Education_B.Sc": ["b.sc", "bachelor of science", "bsc"]
    }
    for col, keywords in edu_map.items():
        if any(kw in text_lower for kw in keywords):
            input_data[col] = 1
            break # Only take the highest/first found

    # 5. Extract Certifications
    cert_map = {
        "Certifications_AWS Certified": ["aws certified", "amazon web services"],
        "Certifications_Deep Learning Specialization": ["deep learning specialization", "coursera deep learning"],
        "Certifications_Google ML": ["google ml", "google machine learning", "tensorflow developer"]
    }
    for col, keywords in cert_map.items():
        if any(kw in text_lower for kw in keywords):
            input_data[col] = 1

    # Prepare DataFrame for prediction
    df_input = pd.DataFrame([input_data])
    
    # Ensure column order matches training
    df_input = df_input[feature_columns]

    try:
        prediction = model.predict(df_input)[0]
        return round(float(prediction), 2)
    except Exception as e:
        print(f"Prediction error: {e}")
        return None

def extract_format_features(text):
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    num_lines = len(lines)
    
    if num_lines == 0:
        return {"bullet_point_count": 0, "avg_line_length": 0, "num_lines": 0, "section_header_count": 0}
    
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
    
    # Section header presence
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

def get_format_score(text):
    if format_model is None or not format_feature_columns:
        return None
        
    features = extract_format_features(text)
    df_input = pd.DataFrame([features])
    
    try:
        for col in format_feature_columns:
            if col not in df_input.columns:
                df_input[col] = 0
        df_input = df_input[format_feature_columns]
        
        probability = format_model.predict_proba(df_input)[0][1]
        return round(probability * 100)
    except Exception as e:
        print(f"Format Prediction error: {e}")
        return None

def get_fresher_score(text):
    if fresher_model is None or not fresher_feature_columns:
        return None
        
    text_lower = text.lower()
    input_data = {col: 0 for col in fresher_feature_columns}
    
    for col in fresher_feature_columns:
        if col.lower() in text_lower:
            input_data[col] = 1
            
    df_input = pd.DataFrame([input_data])
    df_input = df_input[fresher_feature_columns]
    
    try:
        prediction = fresher_model.predict(df_input)[0]
        return round(float(prediction))
    except Exception as e:
        print(f"Fresher Prediction error: {e}")
        return None

# ---------- MAIN LOGIC ----------
@app.route("/", methods=["GET", "POST"])
def index():
    if 'user_email' not in session:
        return redirect(url_for('login'))
    score = None
    format_score = None
    fresher_score = None
    found_sections = []
    missing_sections = []
    word_count = 0
    level = None
    error_msg = None
    suggestions = []

    if request.method == "POST":
        if "resume" not in request.files:
            error_msg = "No file selected. Please upload your resume."
            return render_template("index.html", **locals())

        file = request.files["resume"]

        if file.filename == "":
            error_msg = "No file selected. Please upload your resume."
            return render_template("index.html", **locals())

        if not file.filename.endswith(".pdf"):
            error_msg = "Only PDF files are supported. Please upload a .pdf file."
            return render_template("index.html", **locals())

        # Check file size
        file.seek(0, os.SEEK_END)
        file_size = file.tell()
        file.seek(0)
        if file_size == 0:
            error_msg = "❌ Uploaded file is empty."
            return render_template("index.html", **locals())

        # Extract text
        text = extract_text(file)
        clean_text = text.strip()
        text_lower = clean_text.lower()

        if not clean_text or len(clean_text) < 100:
            error_msg = "❌ Resume content is too short or unreadable."
            return render_template("index.html", **locals())

        # Detect level
        level = detect_level(clean_text)

        # Word count & format
        found_sections, missing_sections, word_count = analyze_format(clean_text)

        has_email = bool(re.search(r'[\w\.-]+@[\w\.-]+', text))
        has_phone = bool(re.search(r'\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}', text))

        # 1. Empty/Too short file -> blocked
        if word_count < 20:
            error_msg = "❌ The uploaded document has too little content to analyze or it is not a resume."
            found_sections = []
            missing_sections = []
            word_count = 0
            level = None
            return render_template("index.html", **locals())

        # 2. Random file -> blocked
        # To definitively distinguish random files (like textbooks, policies) from weak resumes:
        resume_indicators = [
            "education", "experience", "skills", "employment", "internship", 
            "degree", "university", "college", "summary", "projects", 
            "certifications", "achievements", "work history", "profile", "objective"
        ]
        indicators_found = sum(1 for ind in resume_indicators if ind in text_lower)
        
        is_valid_resume = False
        # Condition A: Typical Resume - Has contact info + at least 2 resume headers
        if (has_email or has_phone) and indicators_found >= 2:
            is_valid_resume = True
        # Condition B: Anonymous/Weak Resume - No contact info, but has several resume keywords
        elif indicators_found >= 4:
            is_valid_resume = True
            
        if not is_valid_resume:
            error_msg = "❌ The uploaded document does not appear to be a valid resume. Please upload your actual curriculum vitae."
            found_sections = []
            missing_sections = []
            word_count = 0
            level = None
            return render_template("index.html", **locals())

        # 3. Weak resume -> allowed + score
        # 4. Good resume -> full analysis
        
        # ML-Based Score
        ml_score = get_ml_score(clean_text)
        fmt_score = get_format_score(clean_text)
        fr_score = get_fresher_score(clean_text)
        
        if ml_score is not None:
            score = ml_score
        else:
            # Fallback heuristic calculation if ML model fails
            score = 0
            if "Education" in found_sections: score += 10
            if "Skills" in found_sections: score += 10
            if "Experience" in found_sections or "Internships" in found_sections: score += 10
            if "Contact Info" in found_sections: score += 10
            if "Projects" in found_sections: score += 10
            if "Profile Summary" in found_sections: score += 5
            if "Certifications" in found_sections or "Achievements" in found_sections: score += 5
            
            if 400 <= word_count <= 800: score += 20
            elif 200 <= word_count < 400: score += 15
            elif word_count > 800: score += 10
            else: score += 5
                
            if has_email: score += 5
            if has_phone: score += 5
            if level == "Experienced": score += 10
            else: score += 5
            
            score = min(score, 100)

        if fmt_score is not None:
            format_score = fmt_score
        else:
            # Fallback formatting score based on word count & presence of sections
            format_score = min(100, 30 + (len(found_sections) * 5) + (word_count / 15))
            format_score = round(format_score)

        if fr_score is not None:
            fresher_score = fr_score
        else:
            fresher_score = min(100, (score if score else 0) + 5)



        # Suggestions based on missing sections and length
        if word_count < 300:
            suggestions.append("Resume too short. Add more content, metrics, and details.")
        elif word_count > 1000:
            suggestions.append("Resume too long. Keep it concise (1-2 pages).")

        if missing_sections:
            suggestions.append("Consider adding missing sections: " + ", ".join(missing_sections))
            
        if score is not None and score < 50:
            suggestions.append("Overall content score is low. Try adding more quantifiable achievements and relevant action verbs.")
            
        if format_score is not None and format_score < 50:
            suggestions.append("Your format needs improvement. Use clear bullet points and simple section headers to increase ATS readability.")
            
        if fresher_score is not None and level == "Fresher" and fresher_score < 60:
            suggestions.append("To improve your Fresher rank, focus on listing specific foundational technical skills and coursework.")
            
        if not has_email and not has_phone:
            suggestions.append("Contact information is missing! Make sure your email and phone number are clearly visible.")

        # Save successful analysis to MongoDB history
        history_record = {
            "email": session['user_email'],
            "resume_name": file.filename,
            "score": score,
            "level": level,
            "timestamp": datetime.datetime.utcnow()
        }
        try:
            history_collection.insert_one(history_record)
        except Exception as e:
            print(f"Failed to save history: {e}")

    return render_template("index.html", **locals())


# ---------- RUN ----------
if __name__ == "__main__":
    app.run(debug=True)