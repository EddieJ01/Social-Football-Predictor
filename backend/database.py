from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker
from base import Base

SQLALCHEMY_DATABASE_URL = "sqlite:///./app.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


def get_db():
    with SessionLocal() as db: 
        yield db

def init_db():
    import models
    Base.metadata.create_all(bind=engine)


if __name__ == "__main__":
    print("Creating database and setting up tables...")
    init_db()
    print("Database created successfully as 'app.db'")