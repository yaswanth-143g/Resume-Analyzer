import os
import json
import sqlite3
import datetime
from pathlib import Path
from contextlib import contextmanager
from werkzeug.security import generate_password_hash, check_password_hash

# Set safe DNS resolution timeout to avoid 20+ second freezes on broken SRV domains
try:
    import dns.resolver
    dns.resolver.default_resolver = dns.resolver.Resolver(configure=True)
    dns.resolver.default_resolver.lifetime = 2.0
    dns.resolver.default_resolver.timeout = 1.0
except Exception:
    pass

# Try loading .env if available
try:
    from dotenv import load_dotenv
    load_dotenv()
except Exception:
    pass


class SQLiteCursorWrapper:
    """Wrapper to emulate PyMongo cursor behavior like .sort() and list iteration."""
    def __init__(self, records):
        self._records = list(records)

    def sort(self, key, direction=1):
        reverse = (direction == -1)
        self._records.sort(
            key=lambda x: (x.get(key) is not None, x.get(key)),
            reverse=reverse
        )
        return self

    def __iter__(self):
        return iter(self._records)

    def __len__(self):
        return len(self._records)

    def __getitem__(self, index):
        return self._records[index]


class LocalUsersCollection:
    """SQLite-backed fallback collection for users."""
    def __init__(self, db_path):
        self.db_path = db_path
        self._init_table()

    @contextmanager
    def _get_conn(self):
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
        finally:
            conn.close()

    def _init_table(self):
        with self._get_conn() as conn:
            conn.execute("""
                CREATE TABLE IF NOT EXISTS users (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    fullname TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    password TEXT NOT NULL
                )
            """)
            conn.commit()

    def find_one(self, filter_dict):
        if not filter_dict:
            return None
        col = list(filter_dict.keys())[0]
        val = filter_dict[col]
        with self._get_conn() as conn:
            cursor = conn.cursor()
            cursor.execute(f"SELECT fullname, email, password FROM users WHERE {col} = ? LIMIT 1", (val,))
            row = cursor.fetchone()
            if row:
                return {"fullname": row["fullname"], "email": row["email"], "password": row["password"]}
            return None

    def insert_one(self, doc):
        with self._get_conn() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO users (fullname, email, password) VALUES (?, ?, ?)",
                (doc.get("fullname", ""), doc.get("email", ""), doc.get("password", ""))
            )
            conn.commit()
            return cursor.lastrowid

    def count_documents(self, filter_dict=None):
        with self._get_conn() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT COUNT(*) FROM users")
            return cursor.fetchone()[0]


class LocalHistoryCollection:
    """SQLite-backed fallback collection for analysis history."""
    def __init__(self, db_path):
        self.db_path = db_path
        self._init_table()

    @contextmanager
    def _get_conn(self):
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
        finally:
            conn.close()

    def _init_table(self):
        with self._get_conn() as conn:
            conn.execute("""
                CREATE TABLE IF NOT EXISTS history (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    email TEXT NOT NULL,
                    resume_name TEXT NOT NULL,
                    score REAL,
                    level TEXT,
                    timestamp TEXT NOT NULL
                )
            """)
            conn.commit()

    def insert_one(self, doc):
        ts = doc.get("timestamp")
        if isinstance(ts, datetime.datetime):
            ts_str = ts.isoformat()
        elif ts:
            ts_str = str(ts)
        else:
            ts_str = datetime.datetime.now(datetime.timezone.utc).isoformat()

        with self._get_conn() as conn:
            cursor = conn.cursor()
            cursor.execute(
                "INSERT INTO history (email, resume_name, score, level, timestamp) VALUES (?, ?, ?, ?, ?)",
                (doc.get("email", ""), doc.get("resume_name", ""), doc.get("score"), doc.get("level"), ts_str)
            )
            conn.commit()
            return cursor.lastrowid

    def find(self, filter_dict=None):
        with self._get_conn() as conn:
            cursor = conn.cursor()
            if filter_dict and "email" in filter_dict:
                cursor.execute(
                    "SELECT email, resume_name, score, level, timestamp FROM history WHERE email = ?",
                    (filter_dict["email"],)
                )
            else:
                cursor.execute("SELECT email, resume_name, score, level, timestamp FROM history")

            rows = cursor.fetchall()
            records = []
            for r in rows:
                ts_val = r["timestamp"]
                # Parse to datetime object so templates / apps can use .strftime
                parsed_ts = ts_val
                try:
                    if isinstance(ts_val, str):
                        parsed_ts = datetime.datetime.fromisoformat(ts_val)
                except Exception:
                    parsed_ts = ts_val

                records.append({
                    "email": r["email"],
                    "resume_name": r["resume_name"],
                    "score": r["score"],
                    "level": r["level"],
                    "timestamp": parsed_ts
                })
            return SQLiteCursorWrapper(records)


def _seed_from_data_json(users_col, history_col):
    """Seed initial records from data.json if SQLite tables are empty."""
    json_path = Path("data.json")
    if not json_path.exists():
        return
    try:
        if users_col.count_documents() > 0:
            return
        with open(json_path, "r", encoding="utf-8") as f:
            data = json.load(f)

        for u in data.get("users", []):
            pwd = str(u.get("password", ""))
            hashed = generate_password_hash(pwd) if not pwd.startswith("scrypt:") else pwd
            users_col.insert_one({
                "fullname": u.get("fullname", ""),
                "email": u.get("email", ""),
                "password": hashed
            })

        for h in data.get("history", []):
            history_col.insert_one({
                "email": h.get("email", "vasanthigangavarapu62@gmail.com"),
                "resume_name": h.get("resume_name", "sample_resume.pdf"),
                "score": h.get("score", 50),
                "level": h.get("level", "Fresher"),
                "timestamp": datetime.datetime.now(datetime.timezone.utc)
            })
        print("[DB] Initialized and seeded local SQLite database from data.json.")
    except Exception as e:
        print(f"[DB] Error seeding local database: {e}")


def get_db(mongo_uri=None):
    """
    Connect to MongoDB if a valid URI is reachable.
    Gracefully fall back to local SQLite database if MongoDB is unreachable or unconfigured.
    Returns (users_collection, history_collection, is_mongodb_connected).
    """
    if mongo_uri is None:
        mongo_uri = os.environ.get("MONGO_URI")

    # If no URI was configured in environment, check if default string was provided
    if not mongo_uri:
        mongo_uri = "mongodb+srv://23se02ml230_db_user:rGWKRMnhNQfg7Rei@cluster0.jtvhstm.mongodb.net/?appName=Cluster0"

    client = None
    if mongo_uri and mongo_uri.strip():
        try:
            from pymongo import MongoClient
            client = MongoClient(
                mongo_uri,
                serverSelectionTimeoutMS=2000,
                connectTimeoutMS=2000,
                tls=True,
                tlsAllowInvalidCertificates=True
            )
            # Quick ping check (timeout 2s)
            client.admin.command('ping')
            db = client['ai_mentor_db']
            print("[DB] Connected to MongoDB Atlas successfully.")
            return db['users'], db['history'], True
        except Exception as e:
            print(f"[DB] MongoDB Atlas unavailable ({e}). Falling back to local SQLite database.")
            if client:
                try:
                    client.close()
                except Exception:
                    pass

    # Fallback to local SQLite
    db_path = os.path.join(os.path.dirname(__file__), "ai_mentor_local.db")
    users_col = LocalUsersCollection(db_path)
    history_col = LocalHistoryCollection(db_path)
    _seed_from_data_json(users_col, history_col)
    return users_col, history_col, False


def verify_user_password(stored_password, input_password):
    """Support both hashed passwords and legacy plaintext passwords."""
    if not stored_password or not input_password:
        return False
    try:
        if check_password_hash(stored_password, input_password):
            return True
    except Exception:
        pass
    return stored_password == input_password
