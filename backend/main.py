from fastapi import FastAPI, UploadFile, File
from services.skill_analyzer import analyze_resume
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from services.parser import extract_text
from services.evaluator import evaluate_answer
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)

# HOME

@app.get("/")
def home():

    return {
        "status": "working"
    }


# UPLOAD RESUME

@app.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
):

    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    with open(file_path, "wb") as f:

        content = await file.read()

        f.write(content)

    resume_text = extract_text(
        file_path
    )

    return {

        "message":
            "File uploaded successfully",

        "text":
            resume_text[:2000]

    }


# ANALYZE RESUME

@app.post("/analyze-resume")
async def analyze_resume_api(
    company: str
):

    resume_path = "uploads/resume.pdf"

    resume_text = extract_text(
        resume_path
    )

    result = analyze_resume(
        resume_text,
        company
    )

    return result


# NLP EVALUATION REQUEST

class InterviewRequest(BaseModel):

    question: str

    answer: str


# EVALUATE ANSWER

@app.post("/evaluate-answer")
def evaluate_answer_api(
    data: InterviewRequest
):

    result = evaluate_answer(
        data.question,
        data.answer
    )

    return result