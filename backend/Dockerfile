# Create a lightweight linux image with python 3.14 installed\
FROM python:3.14-slim

#Go to directory /app inside the image
WORKDIR /app

# copies the requirements.txt file and places it inside /app/requirements.txt inside the image
COPY requirements.txt .

# run pip install -r requirements.txt whilst image is being built
RUN pip install --no-cache-dir -r requirements.txt

# Copy everything from backend into /app
COPY . .

# application listens on port 8000
EXPOSE 8000

# command to be run when the container starts
CMD ["uvicorn","app.main:app","--host","0.0.0.0","--port","8000","--reload"]


