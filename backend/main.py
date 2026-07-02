from fastapi import FastAPI, Request, HTTPException, status
from fastapi.responses import HTMLResponse


app = FastAPI()


@app.get("/", response_class=HTMLResponse)
async def home():
    return {"Message": "Hello World"}

