import uvicorn
from dotenv import load_dotenv

if __name__ == "__main__":
    load_dotenv()
    uvicorn.run("app:app", host="0.0.0.0", port=int( os.getenv("PORT", "8080") ), reload=True)
