from fastapi import FastAPI, UploadFile, File
import pdfplumber
import requests

app = FastAPI()

@app.get("/health")
def health():
    return {"status": "AI Engine running 🚀"}

@app.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...)):
    text = ""
    with pdfplumber.open(file.file) as pdf:
        for page in pdf.pages:
            text += page.extract_text() or ""

    return {
        "characters": len(text),
        "preview": text[:500]
    }

@app.get("/github/{username}")
def github_analysis(username: str):
    url = f"https://api.github.com/users/{username}/repos"
    response = requests.get(url)

    if response.status_code != 200:
        return {"error": "GitHub user not found"}

    repos = response.json()
    return {
        "repo_count": len(repos),
        "languages": list(
            {repo["language"] for repo in repos if repo["language"]}
        )
    }
