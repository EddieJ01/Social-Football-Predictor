from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from models.base import Base
from dotenv import load_dotenv
import os


load_dotenv()
DATABASE_URL = os.getenv(
    "DATABASE_URL",
)



engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    with SessionLocal() as db: 
        yield db

# def init_db():
#     import backend.models.models as models
#     Base.metadata.create_all(bind=engine)


# if __name__ == "__main__":
#     print("Creating database and setting up tables...")
#     init_db()
#     print("Database created successfully as 'app.db'")