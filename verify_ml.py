import sys
import os

# Append the current directory to sys.path to import from app.py
sys.path.append(os.getcwd())

try:
    from app import get_ml_score
    
    sample_text = """
    John Doe
    Python Developer
    Experience: 5 years
    Skills: Python, SQL, Machine Learning, TensorFlow, Linux
    Education: B.Tech in Computer Science
    Certifications: AWS Certified
    Projects: Built a chatbot, implemented a recommendation engine, developed a web scraper.
    """
    
    score = get_ml_score(sample_text)
    print(f"Sample Resume Score: {score}")
    
    if score is not None:
        print("✅ ML Scoring Verification Successful!")
    else:
        print("❌ ML Scoring returned None (Likely fallback or error)")

except Exception as e:
    print(f"❌ Verification Failed with error: {e}")
