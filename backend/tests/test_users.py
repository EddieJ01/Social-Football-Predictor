
from pydantic import ValidationError

from models.models import User
from data_validation.user_val import UserCreate, UserResponse

import pytest

#--------------------------------------------------------------------------------
# TEST USER REGISTRATION
def test_register_new_user_succeeds_with_valid_data(client):
    # Test data for a new user
    user = UserCreate(
            email="test1@example.com",
            username="test1User",
            name="Eddie",
            password="Password1234!", 
            country_code="GB"
        )
    
    response = client.post(
        "/api/users/",
        json=user.model_dump()
    )

    assert response.status_code == 201

    body = response.json()
    # print(body)
    assert body["email"] == user.email
    assert body["username"] == user.username
    assert body["name"] == user.name
    assert body["country_code"] == user.country_code
    assert "password" not in body


def test_user_create_rejects_weak_password():
    with pytest.raises(ValidationError) as exc_info:
        UserCreate(
            email="test1@example.com",
            username="test1User",
            name="Eddie",
            password="Password",
            country_code="GB",
        )

    errors = exc_info.value.errors()
    assert any(err["loc"] == ("password",) for err in errors)

  
def test_register_new_user_fails_when_email_already_exists(client, db_session):
    # Arrange: insert a user directly into the test database first
    existing_user = User(
        email="test1@example.com",
        username="existingUser",
        name="Someone Else",
        hashed_password="hashed_password_here",
        country_code="GB",
    )
    db_session.add(existing_user)
    db_session.commit()

    # Act: attempt to register a new user with the same email
    new_user_payload = {
        "email": "test1@example.com",
        "username": "test1User",
        "name": "Eddie",
        "password": "Password1234!",
        "country_code": "GB",
    }
    
    response = client.post("/api/users/", json=new_user_payload)

    # Assert
    assert response.status_code == 400
    assert response.json()["detail"] == "An account with this email already exists."

@pytest.mark.parametrize(
    "invalid_email",
    [
        "testexample.com",       # missing @
        "test@",                 # missing domain
        "@example.com",          # missing local part
        "test@example",          # no TLD
        "test@@example.com",     # multiple @
        "test @example.com",     # contains space
        "",                      # empty string
        "   ",                   # whitespace only
    ],
    ids=[
        "missing_at_symbol",
        "missing_domain",
        "missing_local_part",
        "no_tld",
        "multiple_at_symbols",
        "contains_space",
        "empty_string",
        "whitespace_only",
    ],
)
def test_register_new_user_rejects_invalid_email_format(client, invalid_email):
    payload = {
        "email": invalid_email,
        "username": "test1User",
        "name": "Eddie",
        "password": "Password123",
        "country_code": "GB",
    }
    response = client.post("/api/users/", json=payload)
    assert response.status_code == 422

# ---------------------------------------------------------------------------------