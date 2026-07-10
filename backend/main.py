from fastapi import FastAPI
from routers import users, teams, predictions, fixtures, points, groups, stats, leaderboard, admin
from fastapi.staticfiles import StaticFiles


app = FastAPI()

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

app.include_router(admin.router)





