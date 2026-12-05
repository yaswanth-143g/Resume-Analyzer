import streamlit as st
import PyPDF2
import os
import datetime
import re
import pickle
import json
import pandas as pd
import numpy as np
from pymongo import MongoClient
from werkzeug.security import generate_password_hash, check_password_hash
import io

# ─────────────────────────────────────────────
# PAGE CONFIG  (must be FIRST streamlit call)
# ─────────────────────────────────────────────
st.set_page_config(
    page_title="AI Career Mentor — Resume Analyzer",
    page_icon="🤖",
    layout="wide",
    initial_sidebar_state="expanded",
)

# ─────────────────────────────────────────────
# GLOBAL CSS  (dark glassmorphic theme)
# ─────────────────────────────────────────────
st.markdown("""
<style>
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

html, body, [class*="css"] {
    font-family: 'Inter', sans-serif !important;
}

/* ── Background ── */
.stApp {
    background: #101a33 !important;
    background-image:
        radial-gradient(circle at 0% 0%, rgba(99,102,241,0.15) 0%, transparent 50%),
        radial-gradient(circle at 100% 100%, rgba(139,92,246,0.10) 0%, transparent 50%) !important;
}

/* ── Sidebar ── */
[data-testid="stSidebar"] {
    background: rgba(5, 8, 17, 0.95) !important;
    border-right: 1px solid rgba(255,255,255,0.07) !important;
}
[data-testid="stSidebar"] * { color: #94a3b8 !important; }
[data-testid="stSidebar"] .sidebar-brand {
    font-size: 1.4rem;
    font-weight: 800;
    background: linear-gradient(135deg, #6366f1, #8b5cf6);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
}

/* Hide default streamlit chrome */
#MainMenu, footer, header { visibility: hidden; }
.block-container { padding-top: 1.5rem !important; padding-bottom: 4rem !important; }

/* ── Inputs ── */
[data-baseweb="input"],
[data-baseweb="base-input"] {
    background: rgba(20,28,58,0.95) !important;
    border: 1px solid rgba(99,102,241,0.35) !important;
    border-radius: 10px !important;
}
[data-baseweb="input"] input,
[data-baseweb="base-input"] input,
[data-baseweb="input"] input[type="password"],
[data-baseweb="base-input"] input[type="password"] {
    background: transparent !important;
    color: #f8fafc !important;
    pointer-events: auto !important;
    caret-color: #818cf8 !important;
}
input:-webkit-autofill,
input:-webkit-autofill:focus {
    -webkit-text-fill-color: #f8fafc !important;
    box-shadow: 0 0 0 1000px rgba(20,28,58,0.95) inset !important;
}

/* ── Buttons ── */
.stButton > button {
    background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
    color: white !important;
    border: none !important;
    border-radius: 10px !important;
    font-weight: 700 !important;
    font-size: 1rem !important;
    padding: 0.65rem 1.8rem !important;
    transition: all 0.3s ease !important;
    letter-spacing: 0.5px !important;
}
.stButton > button:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 8px 25px rgba(99,102,241,0.45) !important;
}

/* ── File uploader ── */
[data-testid="stFileUploader"] {
    background: rgba(99,102,241,0.05) !important;
    border: 2px dashed rgba(99,102,241,0.4) !important;
    border-radius: 16px !important;
    padding: 1rem !important;
}

/* ── Metric widgets ── */
[data-testid="metric-container"] {
    background: rgba(255,255,255,0.03) !important;
    border: 1px solid rgba(255,255,255,0.08) !important;
    border-radius: 14px !important;
    padding: 1rem !important;
}
[data-testid="metric-container"] label { color: #94a3b8 !important; }
[data-testid="metric-container"] [data-testid="stMetricValue"] {
    color: #f8fafc !important;
    font-size: 2.5rem !important;
    font-weight: 900 !important;
}

/* ── Progress bar ── */
.stProgress > div > div {
    background: linear-gradient(90deg, #6366f1, #10b981) !important;
    border-radius: 99px !important;
}
.stProgress > div { background: rgba(255,255,255,0.06) !important; border-radius: 99px !important; }

/* ── Success / Error / Warning ── */
.stAlert { border-radius: 12px !important; }

/* ── Tabs ── */
.stTabs [data-baseweb="tab-list"] {
    background: rgba(255,255,255,0.02) !important;
    border-radius: 12px !important;
    padding: 4px !important;
    gap: 4px !important;
}
.stTabs [data-baseweb="tab"] {
    background: transparent !important;
    color: #94a3b8 !important;
    border-radius: 8px !important;
    font-weight: 600 !important;
}
.stTabs [aria-selected="true"] {
    background: linear-gradient(135deg,#6366f1,#8b5cf6) !important;
    color: white !important;
}

/* ── Selectbox / text input labels ── */
label { color: #94a3b8 !important; }

/* Glass card helper */
.glass-card {
    background: rgba(15,23,42,0.6);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 1.5rem;
    margin-bottom: 1rem;
}
.score-label {
    font-size: 0.78rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 1px;
    color: #64748b;
    margin-bottom: 4px;
}
.score-big {
    font-size: 3rem;
    font-weight: 900;
    color: #f8fafc;
    line-height: 1;
}
.tag {
    display: inline-block;
    padding: 3px 12px;
    border-radius: 99px;
    font-size: 0.78rem;
    font-weight: 600;
    margin-top: 6px;
}
.tag-fresher { background: rgba(99,102,241,0.15); color: #818cf8; }
.tag-pro     { background: rgba(16,185,129,0.15); color: #34d399; }
.chip-found { 
    background: rgba(16,185,129,0.12);
    color: #34d399;
    border: 1px solid rgba(16,185,129,0.2);
    border-radius: 99px;
    padding: 4px 14px;
    font-size: 0.82rem;
    font-weight: 600;
    display: inline-block;
    margin: 3px;
}
.chip-missing { 
    background: rgba(239,68,68,0.10);
    color: #fca5a5;
    border: 1px solid rgba(239,68,68,0.2);
    border-radius: 99px;
    padding: 4px 14px;
    font-size: 0.82rem;
    font-weight: 600;
    display: inline-block;
    margin: 3px;
}
</style>
""", unsafe_allow_html=True)

# ─────────────────────────────────────────────
# MONGODB  (same credentials as Flask app)
# ─────────────────────────────────────────────
@st.cache_resource(show_spinner=False)
def get_db():
    try:
        # Read from Streamlit Secrets (Streamlit Cloud) or fall back to hardcoded URI (local dev)
        try:
            MONGO_URI = st.secrets["MONGO_URI"]
        except Exception:
            MONGO_URI = "mongodb+srv://23se02ml230_db_user:rGWKRMnhNQfg7Rei@cluster0.jtvhstm.mongodb.net/?appName=Cluster0"

        client = MongoClient(
            MONGO_URI,
            serverSelectionTimeoutMS=10000,
            tls=True,
            tlsAllowInvalidCertificates=False
        )
        client.admin.command('ping')
        db = client['ai_mentor_db']
        return db['users'], db['history']
    except Exception as e:
        st.warning(f"⚠️ Database connection failed: {e}")
        return None, None

users_col, history_col = get_db()

# ─────────────────────────────────────────────
# ML MODELS
# ─────────────────────────────────────────────
@st.cache_resource(show_spinner=False)
def load_models():
    model, feature_columns = None, []
    format_model, format_feature_columns = None, []
    fresher_model, fresher_feature_columns = None, []

    try:
        if os.path.exists("model.pkl") and os.path.exists("model_features.json"):
            with open("model.pkl", "rb") as f: model = pickle.load(f)
            with open("model_features.json", "r") as f: feature_columns = json.load(f)

        if os.path.exists("format_model.pkl") and os.path.exists("format_features.json"):
            with open("format_model.pkl", "rb") as f: format_model = pickle.load(f)
            with open("format_features.json", "r") as f: format_feature_columns = json.load(f)

        if os.path.exists("fresher_model.pkl") and os.path.exists("fresher_features.json"):
            with open("fresher_model.pkl", "rb") as f: fresher_model = pickle.load(f)
            with open("fresher_features.json", "r") as f: fresher_feature_columns = json.load(f)
    except Exception:
        pass

    return model, feature_columns, format_model, format_feature_columns, fresher_model, fresher_feature_columns

model, feature_columns, format_model, format_feature_columns, fresher_model, fresher_feature_columns = load_models()

# ─────────────────────────────────────────────
# SESSION STATE INIT
# ─────────────────────────────────────────────
if "logged_in" not in st.session_state:
    st.session_state.logged_in = False
    st.session_state.user_email = ""
    st.session_state.user_name = ""
if "page" not in st.session_state:
    st.session_state.page = "resume"

# ─────────────────────────────────────────────
# CORE LOGIC FUNCTIONS  (identical to Flask app)
# ─────────────────────────────────────────────
def extract_text(file_bytes):
    text = ""
    try:
        reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text
    except Exception:
        text = ""
    return text

def detect_level(text):
    experience_keywords = ["experience", "worked at", "company", "years", "internship", "professional experience"]
    return "Experienced" if any(w in text.lower() for w in experience_keywords) else "Fresher"

def analyze_format(text):
    sections = {
        "Profile Summary": ["summary", "profile", "objective"],
        "Education":       ["education", "academic qualifications"],
        "Skills":          ["skills", "technical skills"],
        "Projects":        ["project", "projects"],
        "Experience":      ["experience", "work experience"],
        "Internships":     ["internship", "internships"],
        "Certifications":  ["certification", "certifications"],
        "Achievements":    ["achievement", "achievements"],
        "Contact Info":    ["email", "phone", "contact"],
    }
    found, missing = [], []
    text_lower = text.lower()
    for section, keywords in sections.items():
        (found if any(w in text_lower for w in keywords) else missing).append(section)
    return found, missing, len(text.split())

def get_ml_score(text):
    if model is None or not feature_columns: return None
    text_lower = text.lower()
    input_data = {col: 0 for col in feature_columns}
    exp_match = re.search(r'(\d+)\+?\s*(?:year|yr)', text_lower)
    if exp_match: input_data["Experience (Years)"] = int(exp_match.group(1))
    proj_count = sum(1 for w in ["project", "developed", "built", "implemented"] if w in text_lower)
    input_data["Projects Count"] = min(proj_count, 10)
    for skill in ["C++","Cybersecurity","Deep Learning","Ethical Hacking","Java","Linux",
                  "Machine Learning","NLP","Networking","Python","Pytorch","React","SQL","TensorFlow"]:
        if skill.lower() in text_lower: input_data[skill] = 1
    edu_map = {
        "Education_PhD":    ["phd","doctor of philosophy"],
        "Education_MBA":    ["mba","master of business"],
        "Education_M.Tech": ["m.tech","master of technology","mtech"],
        "Education_B.Tech": ["b.tech","bachelor of technology","btech"],
        "Education_B.Sc":   ["b.sc","bachelor of science","bsc"],
    }
    for col, kws in edu_map.items():
        if any(k in text_lower for k in kws): input_data[col] = 1; break
    cert_map = {
        "Certifications_AWS Certified":               ["aws certified","amazon web services"],
        "Certifications_Deep Learning Specialization":["deep learning specialization","coursera deep learning"],
        "Certifications_Google ML":                   ["google ml","google machine learning","tensorflow developer"],
    }
    for col, kws in cert_map.items():
        if any(k in text_lower for k in kws): input_data[col] = 1
    df = pd.DataFrame([input_data])[feature_columns]
    try:   return round(float(model.predict(df)[0]), 2)
    except: return None

def extract_format_features(text):
    lines = [l.strip() for l in text.split('\n') if l.strip()]
    if not lines: return {"bullet_point_count": 0,"avg_line_length": 0,"num_lines": 0,"section_header_count": 0}
    bullet_count = sum(1 for l in lines if re.match(r'^[•\-\*]|^\d+\.|^[a-zA-Z]\)', l))
    avg_line_length = sum(len(l.split()) for l in lines) / len(lines)
    section_kws = ["education","experience","work history","skills","projects","certifications",
                   "achievements","summary","profile","objective","publications","languages"]
    sc = sum(1 for l in lines if len(l.split()) <= 4 and
             (any(kw == l.lower() for kw in section_kws) or l.isupper()))
    return {"bullet_point_count": bullet_count,"avg_line_length": avg_line_length,
            "num_lines": len(lines),"section_header_count": sc}

def get_format_score(text):
    if format_model is None or not format_feature_columns: return None
    feats = extract_format_features(text)
    df = pd.DataFrame([feats])
    for col in format_feature_columns:
        if col not in df.columns: df[col] = 0
    df = df[format_feature_columns]
    try:   return round(format_model.predict_proba(df)[0][1] * 100)
    except: return None

def get_fresher_score(text):
    if fresher_model is None or not fresher_feature_columns: return None
    text_lower = text.lower()
    input_data = {col: (1 if col.lower() in text_lower else 0) for col in fresher_feature_columns}
    df = pd.DataFrame([input_data])[fresher_feature_columns]
    try:   return round(float(fresher_model.predict(df)[0]))
    except: return None

# ─────────────────────────────────────────────
# AUTH PAGES
# ─────────────────────────────────────────────
def page_login():
    st.markdown("""
    <div style='text-align:center;padding:2rem 0 1rem;'>
        <div style='font-size:3rem;'>🤖</div>
        <h1 style='font-size:2.4rem;font-weight:900;background:linear-gradient(135deg,#6366f1,#8b5cf6);
            -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin:0;'>
            AI Career Mentor</h1>
        <p style='color:#94a3b8;margin-top:0.5rem;'>Sign in to analyze your resume with AI</p>
    </div>""", unsafe_allow_html=True)

    col1, col2, col3 = st.columns([1, 1.8, 1])
    with col2:
        tab1, tab2 = st.tabs(["🔑 Sign In", "📝 Register"])

        with tab1:
            with st.form("login_form"):
                email = st.text_input("Email", placeholder="you@email.com")
                password = st.text_input("Password", type="password", placeholder="••••••••")
                submitted = st.form_submit_button("Sign In →", use_container_width=True)
                if submitted:
                    if not email or not password:
                        st.error("Please fill in all fields.")
                    elif users_col is None:
                        st.error("Database unavailable. Please try again later.")
                    else:
                        try:
                            user = users_col.find_one({"email": email})
                            if user and check_password_hash(user['password'], password):
                                st.session_state.logged_in = True
                                st.session_state.user_email = user['email']
                                st.session_state.user_name = user['fullname']
                                st.rerun()
                            else:
                                st.error("Invalid email or password.")
                        except Exception as e:
                            st.error(f"Database error: {e}")

        with tab2:
            with st.form("register_form"):
                fullname = st.text_input("Full Name", placeholder="John Doe")
                reg_email = st.text_input("Email", placeholder="you@email.com", key="reg_email")
                reg_pass = st.text_input("Password", type="password", placeholder="••••••••", key="reg_pass")
                reg_submitted = st.form_submit_button("Create Account →", use_container_width=True)
                if reg_submitted:
                    if not fullname or not reg_email or not reg_pass:
                        st.error("Please fill in all fields.")
                    elif users_col is None:
                        st.error("Database unavailable. Please try again later.")
                    else:
                        try:
                            if users_col.find_one({"email": reg_email}):
                                st.error("Email already registered. Please sign in.")
                            else:
                                users_col.insert_one({
                                    "fullname": fullname,
                                    "email": reg_email,
                                    "password": generate_password_hash(reg_pass)
                                })
                                st.success("Account created! Please sign in.")
                        except Exception as e:
                            st.error(f"Database error: {e}")

# ─────────────────────────────────────────────
# RESUME ANALYZER PAGE
# ─────────────────────────────────────────────
def page_resume():
    st.markdown("""
    <div style='text-align:center;padding:1.5rem 0 2rem;'>
        <h1 style='font-size:2.6rem;font-weight:900;
            background:linear-gradient(180deg,#fff,#94a3b8);
            -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
            letter-spacing:-1px;margin-bottom:0.5rem;'>AI Resume Analyzer</h1>
        <p style='color:#94a3b8;font-size:1.05rem;'>
            Upload your resume and get an instant AI-powered analysis with actionable suggestions
        </p>
    </div>""", unsafe_allow_html=True)

    uploaded_file = st.file_uploader(
        "📄 Drop your PDF resume here",
        type=["pdf"],
        help="Only PDF files are supported."
    )

    if uploaded_file is not None:
        if st.button("🚀 Analyze Resume", use_container_width=True):
            with st.spinner("Analyzing your resume…"):
                file_bytes = uploaded_file.read()

                # Validation
                if len(file_bytes) == 0:
                    st.error("❌ Uploaded file is empty.")
                    return

                text = extract_text(file_bytes)
                clean_text = text.strip()
                text_lower = clean_text.lower()

                if not clean_text or len(clean_text) < 100:
                    st.error("❌ Resume content is too short or unreadable.")
                    return

                found_sections, missing_sections, word_count = analyze_format(clean_text)
                has_email = bool(re.search(r'[\w\.-]+@[\w\.-]+', text))
                has_phone = bool(re.search(r'\(?\d{3}\)?[-.\\s]?\d{3}[-.\\s]?\d{4}', text))

                if word_count < 20:
                    st.error("❌ The uploaded document has too little content to analyze.")
                    return

                resume_indicators = [
                    "education","experience","skills","employment","internship",
                    "degree","university","college","summary","projects",
                    "certifications","achievements","work history","profile","objective"
                ]
                indicators_found = sum(1 for ind in resume_indicators if ind in text_lower)
                is_valid = ((has_email or has_phone) and indicators_found >= 2) or (indicators_found >= 4)
                if not is_valid:
                    st.error("❌ The uploaded document does not appear to be a valid resume.")
                    return

                level = detect_level(clean_text)
                ml_score = get_ml_score(clean_text)
                fmt_score = get_format_score(clean_text)
                fr_score  = get_fresher_score(clean_text)

                # Content score
                if ml_score is not None:
                    score = ml_score
                else:
                    score = 0
                    if "Education"    in found_sections: score += 10
                    if "Skills"       in found_sections: score += 10
                    if "Experience"   in found_sections or "Internships" in found_sections: score += 10
                    if "Contact Info" in found_sections: score += 10
                    if "Projects"     in found_sections: score += 10
                    if "Profile Summary" in found_sections: score += 5
                    if "Certifications" in found_sections or "Achievements" in found_sections: score += 5
                    if 400 <= word_count <= 800: score += 20
                    elif 200 <= word_count < 400: score += 15
                    elif word_count > 800: score += 10
                    else: score += 5
                    if has_email: score += 5
                    if has_phone: score += 5
                    score += 10 if level == "Experienced" else 5
                    score = min(score, 100)

                # Format score
                if fmt_score is not None:
                    format_score = fmt_score
                else:
                    format_score = round(min(100, 30 + len(found_sections) * 5 + word_count / 15))

                # Fresher score
                fresher_score = fr_score if fr_score is not None else min(100, score + 5)

                # ── Display results ──
                st.markdown("---")
                st.markdown("### 📊 Analysis Results")

                c1, c2, c3 = st.columns(3)
                with c1:
                    tag = f'<span class="tag tag-{"fresher" if level=="Fresher" else "pro"}">{level}</span>'
                    st.markdown(f"""<div class="glass-card" style="text-align:center;">
                        <div class="score-label">Content Score</div>
                        <div class="score-big" style="color:#818cf8;">{int(score)}</div>
                        <div class="score-label" style="margin-top:4px;">/100</div>
                        {tag}
                        <div style="margin-top:0.8rem;color:#94a3b8;font-size:0.85rem;">
                        {"Excellent! Well prepared." if score>=80 else "Good, needs minor updates." if score>=60 else "Average, needs more content." if score>=40 else "Needs significant work."}</div>
                    </div>""", unsafe_allow_html=True)
                    st.progress(int(score) / 100)

                with c2:
                    st.markdown(f"""<div class="glass-card" style="text-align:center;">
                        <div class="score-label">Format Score</div>
                        <div class="score-big" style="color:#34d399;">{int(format_score)}</div>
                        <div class="score-label" style="margin-top:4px;">/100</div>
                        <div style="margin-top:1.3rem;color:#94a3b8;font-size:0.85rem;">
                        {"Excellent layout!" if format_score>=80 else "Good formatting." if format_score>=60 else "Average structure." if format_score>=40 else "Needs standard sections."}</div>
                    </div>""", unsafe_allow_html=True)
                    st.progress(int(format_score) / 100)

                with c3:
                    st.markdown(f"""<div class="glass-card" style="text-align:center;">
                        <div class="score-label">Fresher Match</div>
                        <div class="score-big" style="color:#a78bfa;">{int(fresher_score)}</div>
                        <div class="score-label" style="margin-top:4px;">/100</div>
                        <div style="margin-top:1.3rem;color:#94a3b8;font-size:0.85rem;">
                        {"Highly competitive fit!" if fresher_score>=80 else "Good starting profile." if fresher_score>=60 else "Needs foundational skills." if fresher_score>=40 else "Add entry-level skills."}</div>
                    </div>""", unsafe_allow_html=True)
                    st.progress(int(fresher_score) / 100)

                # ── Sections ──
                st.markdown("#### 📄 Format Analysis")
                st.markdown(f"**Word Count:** `{word_count} words`")

                col_a, col_b = st.columns(2)
                with col_a:
                    if found_sections:
                        st.markdown("**✅ Strong Sections**")
                        chips = " ".join([f'<span class="chip-found">✓ {s}</span>' for s in found_sections])
                        st.markdown(chips, unsafe_allow_html=True)
                with col_b:
                    if missing_sections:
                        st.markdown("**❌ Needs Improvement**")
                        chips = " ".join([f'<span class="chip-missing">✗ {s}</span>' for s in missing_sections])
                        st.markdown(chips, unsafe_allow_html=True)

                # ── AI Suggestions ──
                suggestions = []
                if word_count < 300:
                    suggestions.append("Resume too short. Add more content, metrics, and details.")
                elif word_count > 1000:
                    suggestions.append("Resume too long. Keep it concise (1–2 pages).")
                if missing_sections:
                    suggestions.append("Consider adding missing sections: " + ", ".join(missing_sections))
                if score < 50:
                    suggestions.append("Overall content score is low. Try adding more quantifiable achievements and relevant action verbs.")
                if format_score < 50:
                    suggestions.append("Your format needs improvement. Use clear bullet points and simple section headers to increase ATS readability.")
                if level == "Fresher" and fresher_score < 60:
                    suggestions.append("To improve your Fresher rank, focus on listing specific foundational technical skills and coursework.")
                if not has_email and not has_phone:
                    suggestions.append("Contact information is missing! Make sure your email and phone number are clearly visible.")

                if suggestions:
                    st.markdown("#### 🧠 AI Suggestions")
                    for s in suggestions:
                        st.markdown(f"""<div class="glass-card" style="padding:0.8rem 1.2rem;margin-bottom:0.4rem;">
                            💡 <span style="color:#f8fafc;">{s}</span></div>""", unsafe_allow_html=True)

                # ── Save to MongoDB ──
                if history_col is not None:
                    try:
                        history_col.insert_one({
                            "email": st.session_state.user_email,
                            "resume_name": uploaded_file.name,
                            "score": score,
                            "level": level,
                            "timestamp": datetime.datetime.utcnow()
                        })
                    except Exception:
                        pass

                st.success("✅ Analysis complete! Scroll up to review your scores.")

# ─────────────────────────────────────────────
# HISTORY PAGE
# ─────────────────────────────────────────────
def page_history():
    st.markdown("### 🕒 Analysis History")
    if history_col is None:
        st.error("Database unavailable.")
        return
    try:
        records = list(history_col.find({"email": st.session_state.user_email}).sort("timestamp", -1))
    except Exception as e:
        st.error(f"Could not fetch history: {e}")
        return

    if not records:
        st.info("No history yet. Analyze a resume to get started!")
        return

    for rec in records:
        ts = rec.get("timestamp", "")
        ts_str = ts.strftime("%Y-%m-%d %H:%M UTC") if isinstance(ts, datetime.datetime) else str(ts)
        score = rec.get("score", "—")
        level = rec.get("level", "—")
        name  = rec.get("resume_name", "Unknown")
        level_color = "#818cf8" if level == "Fresher" else "#34d399"
        st.markdown(f"""<div class="glass-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;">
            <div>
                <div style="font-weight:700;color:#f8fafc;">📄 {name}</div>
                <div style="font-size:0.82rem;color:#64748b;">{ts_str}</div>
            </div>
            <div style="text-align:right;">
                <div style="font-size:1.6rem;font-weight:900;color:#818cf8;">{int(score) if isinstance(score,(int,float)) else score}</div>
                <span style="font-size:0.78rem;font-weight:700;color:{level_color};">{level}</span>
            </div>
        </div>""", unsafe_allow_html=True)

# ─────────────────────────────────────────────
# INTERVIEW TIPS PAGE
# ─────────────────────────────────────────────
def page_interview():
    st.markdown("### 🎤 Interview Preparation Tips")
    tips = [
        ("Research the Company", "Study the company's mission, products, competitors, and recent news before the interview."),
        ("Practice STAR Method", "Structure answers using Situation, Task, Action, Result for behavioral questions."),
        ("Prepare Your Questions", "Have 3–5 thoughtful questions ready to ask your interviewer about the role and team."),
        ("Technical Preparation", "Practice coding problems on LeetCode / HackerRank. Review data structures and algorithms."),
        ("Body Language & Confidence", "Maintain eye contact, sit up straight, and speak clearly. Confidence matters as much as content."),
        ("Mock Interviews", "Do at least 2–3 mock interviews with a friend or via Pramp / Interviewing.io before the real one."),
        ("Follow Up", "Send a thank-you email within 24 hours of your interview mentioning specific topics you discussed."),
    ]
    for i, (title, desc) in enumerate(tips, 1):
        st.markdown(f"""<div class="glass-card">
            <div style="font-weight:700;font-size:1.05rem;color:#818cf8;margin-bottom:0.3rem;">{i}. {title}</div>
            <div style="color:#94a3b8;">{desc}</div>
        </div>""", unsafe_allow_html=True)

# ─────────────────────────────────────────────
# JOBS PAGE
# ─────────────────────────────────────────────
def page_jobs():
    st.markdown("### 💼 Job Search Resources")
    platforms = [
        ("LinkedIn Jobs", "https://www.linkedin.com/jobs/", "The world's largest professional network with millions of job listings."),
        ("Naukri.com", "https://www.naukri.com/", "India's #1 job portal for all levels of experience."),
        ("Internshala", "https://internshala.com/", "Best platform for internships and fresher jobs in India."),
        ("Indeed", "https://www.indeed.com/", "Search millions of jobs from thousands of job sites, newspapers, and company boards."),
        ("Glassdoor", "https://www.glassdoor.com/", "Find jobs and read anonymous company reviews and salary information."),
        ("AngelList (Wellfound)", "https://wellfound.com/", "Find startup jobs and connect with top tech companies."),
        ("HackerEarth Jobs", "https://www.hackerearth.com/jobs/", "Jobs curated for developers and tech professionals."),
    ]
    for name, url, desc in platforms:
        st.markdown(f"""<div class="glass-card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:1rem;">
            <div>
                <div style="font-weight:700;font-size:1.05rem;color:#f8fafc;">{name}</div>
                <div style="color:#94a3b8;font-size:0.9rem;">{desc}</div>
            </div>
            <a href="{url}" target="_blank" style="
                background:linear-gradient(135deg,#6366f1,#8b5cf6);
                color:white;font-weight:700;font-size:0.85rem;
                padding:8px 20px;border-radius:8px;text-decoration:none;
                white-space:nowrap;">Visit →</a>
        </div>""", unsafe_allow_html=True)

# ─────────────────────────────────────────────
# SIDEBAR  (only shown when logged in)
# ─────────────────────────────────────────────
def render_sidebar():
    with st.sidebar:
        st.markdown("""
        <div style="padding:1rem 0 1.5rem;">
            <div style="font-size:2rem;text-align:center;">🤖</div>
            <div class="sidebar-brand" style="text-align:center;font-size:1.3rem;font-weight:800;
                background:linear-gradient(135deg,#6366f1,#8b5cf6);
                -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;">
                AI Career Mentor</div>
        </div>
        """, unsafe_allow_html=True)

        name  = st.session_state.user_name
        email = st.session_state.user_email
        st.markdown(f"""<div style="background:rgba(99,102,241,0.08);border:1px solid rgba(99,102,241,0.15);
            border-radius:12px;padding:0.8rem;margin-bottom:1.5rem;text-align:center;">
            <div style="font-weight:700;color:#f8fafc;font-size:0.95rem;">👤 {name}</div>
            <div style="color:#64748b;font-size:0.78rem;">{email}</div>
        </div>""", unsafe_allow_html=True)

        pages = [
            ("📝 Resume Analyzer", "resume"),
            ("🎤 Interview Tips",  "interview"),
            ("💼 Job Boards",      "jobs"),
            ("🕒 History",         "history"),
        ]
        for label, key in pages:
            is_active = st.session_state.page == key
            btn_style = (
                "background:linear-gradient(135deg,#6366f1,#8b5cf6);color:white;font-weight:700;"
                if is_active else ""
            )
            if st.button(label, key=f"nav_{key}", use_container_width=True):
                st.session_state.page = key
                st.rerun()

        st.markdown("<br><br>", unsafe_allow_html=True)
        if st.button("🚪 Logout", use_container_width=True):
            st.session_state.logged_in = False
            st.session_state.user_email = ""
            st.session_state.user_name  = ""
            st.session_state.page = "resume"
            st.rerun()

# ─────────────────────────────────────────────
# MAIN ROUTER
# ─────────────────────────────────────────────
if not st.session_state.logged_in:
    page_login()
else:
    render_sidebar()
    page = st.session_state.page
    if   page == "resume":    page_resume()
    elif page == "interview": page_interview()
    elif page == "jobs":      page_jobs()
    elif page == "history":   page_history()
