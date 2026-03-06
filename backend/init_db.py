"""
Initialize the MySQL database for Flappy Bird game.
Run this script to create the database and tables.
"""
import pymysql
from sqlalchemy import create_engine, text
from dotenv import load_dotenv
import os

load_dotenv()


def create_database():
    """Create the database if it doesn't exist."""
    connection = pymysql.connect(
        host=os.getenv("DATABASE_HOST", "localhost"),
        port=int(os.getenv("DATABASE_PORT", 3306)),
        user=os.getenv("DATABASE_USER", "root"),
        password=os.getenv("DATABASE_PASSWORD", "password")
    )
    
    cursor = connection.cursor()
    db_name = os.getenv("DATABASE_NAME", "flappy_bird")
    
    # Create database
    cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
    print(f"Database '{db_name}' created or already exists.")
    
    cursor.close()
    connection.close()


def create_tables():
    """Create all tables using SQLAlchemy."""
    from database import engine, Base
    
    # Create all tables
    Base.metadata.create_all(bind=engine)
    print("Tables created successfully.")


if __name__ == "__main__":
    print("Initializing Flappy Bird database...")
    create_database()
    create_tables()
    print("Database initialization complete!")