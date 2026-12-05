print("Program Started")

import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
import pickle
import os
import sys
import json

try:
    print("Libraries Loaded")

    #  Check dataset file
    if not os.path.exists("resume_skill_dataset.csv"):
        print("ERROR: CSV file not found!")
        sys.exit(1)

    #  Load dataset
    data = pd.read_csv("resume_skill_dataset.csv")
    print("Dataset Loaded")

    
    #  DROP IRRELEVANT / NON-EXTRACTABLE COLUMNS
   
    # We drop things that won't typically be in a resume PDF.
    extractable_features = [
        "Skills", "Experience (Years)", "Education", 
        "Certifications", "Projects Count"
    ]
    target = "AI Score (0-100)"
    
    # We use only these for training
    df = data[extractable_features + [target]].copy()

    
    #  HANDLE SKILLS COLUMN (ML Multi-Label)
   
    # Expand nested skills into dummy columns
    skills_dummies = df["Skills"].str.get_dummies(sep=", ")
    df = pd.concat([df.drop("Skills", axis=1), skills_dummies], axis=1)

   
    #  CONVERT REMAINING TEXT TO NUMBERS
   
    # Education, Certifications etc.
    df = pd.get_dummies(df)

    
    #  TARGET COLUMN
    
    if target not in df.columns:
        print(f"ERROR: '{target}' column not found!")
        sys.exit(1)

    X = df.drop(columns=[target])
    y = df[target]

    # Save the feature columns list so app.py knows exactly which columns to create
    feature_columns = X.columns.tolist()
    with open("model_features.json", "w") as f:
        json.dump(feature_columns, f)

    
    #  TRAIN TEST SPLIT
   
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )

    
    # MODEL TRAINING
    
    model = RandomForestRegressor(n_estimators=100, random_state=42)
    model.fit(X_train, y_train)

   
    #  MODEL ACCURACY
    
    accuracy = model.score(X_test, y_test)
    print("Model R2 Accuracy:", accuracy)

    
    #  SAVE MODEL
  
    with open("model.pkl", "wb") as f:
        pickle.dump(model, f)

    print("Model Trained Successfully")
    print("model.pkl and model_features.json saved")

except Exception as e:
    print("ERROR during execution:", e)
