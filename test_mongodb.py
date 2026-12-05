from pymongo import MongoClient
import sys

try:
    # Attempt to connect to MongoDB Atlas
    MONGO_URI = "mongodb+srv://23se02ml230_db_user:rGWKRMnhNQfg7Rei@cluster0.jtvhstm.mongodb.net/?appName=Cluster0"
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    # The ismaster command is a simple way to check if the server is responding
    client.admin.command('ismaster')
    print("Successfully connected to MongoDB!")
    
    # Check databases
    db = client['ai_mentor_db']
    print(f"Connected to database: {db.name}")
    
except Exception as e:
    print("Connection to MongoDB failed.")
    print(f"Error: {e}")
    sys.exit(1)
finally:
    if 'client' in locals():
        client.close()
