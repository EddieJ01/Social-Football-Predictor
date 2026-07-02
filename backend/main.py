from fastapi import FastAPI
from routers import users, teams, predictions


app = FastAPI()

app.include_router(users.router)
app.include_router(teams.router)
app.include_router(predictions.router)





