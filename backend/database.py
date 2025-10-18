import sqlite3

DB_NAME = "movies.db"

def init_db():
    conn = sqlite3.connect(DB_NAME)
    c = conn.cursor()
    c.execute('''
        CREATE TABLE IF NOT EXISTS movies (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            director TEXT,
            genre TEXT,
            platform TEXT,
            status TEXT,
            episodes_watched INTEGER DEFAULT 0,
            total_episodes INTEGER DEFAULT 0,
            rating REAL DEFAULT 0,
            review TEXT
        )
    ''')
    conn.commit()
    conn.close()
