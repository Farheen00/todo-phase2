from sqlmodel import Session
from typing import Generator
import os
from dotenv import load_dotenv
from sqlmodel import create_engine

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./todo_local.db")  # Using local SQLite for development

# Create the engine (using sync engine for simplicity)
engine = create_engine(DATABASE_URL)

def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session