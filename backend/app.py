from fastapi import FastAPI #type: ignore

app = FastAPI()

@app.get("/")
def index():
    return {"message": "Hello, World!"}

@app.get("/about")
def about():
    return {"message": "About!"}

if __name__ == "__main__":
    pass