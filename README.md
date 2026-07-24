# Social Football Predictor

## Overview

This project is a web application that allows users to predict premier league matches. User's can predict scores for each match, join and manage leagues with friends, compare statistics, and climb leaderboards.

> **Note**
>
> This project is actively developed as a personal portfolio and learning project. The repository is public so that employers and recruiters can review the implementation, but I am not currently accepting code contributions. This project is currently under active development (as of July 2026).

Site Link: https://www.scoreclub.uk/

## Features

- User authentication using modern secure practices.
- Predict Premier league matches before kick off.
- Automatic points calculations based on prediciton accuracy.
- Create, Join and manage private leagues.
- Global, National, League leaderboards.
- User statistics.
- Predicted League table and live premier league table.
- REST API with OpenAPI documentation
- Database versioning and migrations with Alembic.
- Backend test suite.


## Tech Stack

### Backend

- FastAPI - API development framework.
- Pydantic - Data validation layer.
- Alembic - Python database migration layer
- SQLAlchemy - Python ORM for database access.
- PyJWT - JWT authentication.
- Passlib/Bcrypt — Secure password hashing.

### Database

- Initially using SQLite database in early development. 
- Migrated over to a Postgresql server before production deployment. 

### Frontend

- Vite - Build tool for setting up project and managing environment.
- Typescript - Use for more secure typing and fewer runtime bugs.
- React - Popular frontend framework for creating reusable modular frontend components.
- Tailwind css - utility first css framework for creating good designs quickly.
- React Router - Client side routing.
- Axios - For API calls.

## Testing

### Backend

- Pytest
- FastAPI TestClient
- Isolated PostgreSQL test database

### Frontend

- Vitest
- React Testing Library

## Architecture

- React provides the User interface.
- Axios service layer to provide calls to the backend API.
- FastAPI exposes a REST API.
- PostgreSQL stores application data.
- JWT authentication secures protected endpoints.


## Deployment

- Containerised via Docker.
- Hosted using Railway.
- PostgreSQL for storage.
- Environment variables for configuration and keys.

## Future Improvements

There are a number of improvements I still want to make, a few include.

- User email verification on sign up.
- Chat system for private leagues.
- In depth team statistics.
- Form stats and information per fixture.
- Achievements.
- Weekly bonus challenges (top scorer, best player etc).
- Additional Leagues and cups.

## Contributing

This repository is primarily a personal portfolio project and is not currently accepting external contributions.
If you discover a bug or have suggestions for improvements, feel free to open an Issue.

A better name suggestion would be appreciated :)

## Screenshots

![Prediction page snippet](docs/screenshots/predict.png)
![Leaderboard page snippet](docs/screenshots/leaderboard.png)
![Profile page snippet](docs/screenshots/profile.png)
![Tables page snippet](docs/screenshots/tables.png)
