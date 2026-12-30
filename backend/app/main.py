from fastapi import FastAPI
from app.routers import utils, admin, fixtures, groups, leaderboard, points, position, predictions, stats, teams
from app.routers import users
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from fastapi.testclient import TestClient

from contextlib import asynccontextmanager
from app.utils.logging_config import configure_logging
import logging

import os
from dotenv import load_dotenv
load_dotenv()

configure_logging()
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    logger.info("Application startup")
    yield
    logger.info("Application shutdown")


origins = os.getenv("ORIGINS", "").split(",")

app = FastAPI(lifespan=lifespan)
client = TestClient(app)

logger.info("APP RUNNING")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/logos", 
          StaticFiles(directory="data/team_logos"), 
          name="logos")

app.include_router(users.router)
app.include_router(stats.router)
app.include_router(teams.router)
app.include_router(predictions.router)
app.include_router(fixtures.router)
app.include_router(points.router)
app.include_router(groups.router)
app.include_router(leaderboard.router)
app.include_router(position.router)
app.include_router(admin.router)
app.include_router(utils.router)





