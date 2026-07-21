# tests/conftest.py
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from fastapi.testclient import TestClient

from app.models.models import User
from app.main import app
from app.database.database import  get_db
from app.models.base import Base
from app.utils.dependancies import get_current_user

from dotenv import load_dotenv
import os

load_dotenv(".env.test")
TEST_DATABASE_URL = os.getenv("TEST_DATABASE_URL")


engine = create_engine(
    TEST_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    Base.metadata.create_all(bind=engine)
    session = TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()
        Base.metadata.drop_all(bind=engine)


## base client with no authentication
## used for testing endpoints with no get_current_user auth.
@pytest.fixture(scope="function")
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    yield TestClient(app)
    app.dependency_overrides.clear()

## Depends on the client so the override_get_db is still called
@pytest.fixture(scope="function")
def authenticated_client(client, db_session):
    user = User(
        id=123,
        name="testuser",
        username="testuser",
        email="test@example.com",
        hashed_password="Password123!",
        country_code="GB"
    )
    db_session.add(user)
    db_session.commit()
    db_session.refresh(user)

    def fake_current_user():
        return user

    app.dependency_overrides[get_current_user] = fake_current_user

    yield client

    app.dependency_overrides.pop(get_current_user, None)

