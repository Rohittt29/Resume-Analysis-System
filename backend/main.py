from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.services.resume_service import ResumeService
from backend.services.ml_service import MLService
from backend.models.schemas import AnalyzeRequest, AnalysisResponse, UploadResponse
from fastapi import File, UploadFile, HTTPException

app = FastAPI(
    title="Resume Analysis System",
    description="Enterprise-grade Resume Analysis API",
    version="1.0.0"
)

# CORS config
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

resume_service = ResumeService()
ml_service = MLService()

@app.get("/")
def read_root():
    return {"message": "Resume Analysis System API is Online"}

@app.post("/upload-resume", response_model=UploadResponse)
async def upload_resume(file: UploadFile = File(...)):
    try:
        content = await resume_service.extract_text(file)
        return {"filename": file.filename, "extracted_text": content}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/analyze-resume")
async def analyze_resume(request: AnalyzeRequest):
    try:
        analysis = ml_service.analyze(request.resume_text, request.job_description)
        return analysis
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

from pydantic import EmailStr
from backend.services.email_service import EmailService
from backend.models.schemas import AnalyzeRequest, AnalysisResponse, UploadResponse, LoginRequest

# ... existing code ...

email_service = EmailService()

@app.post("/auth/login")
async def login(request: LoginRequest):
    try:
        # In a real app, generate token/magic link here
        await email_service.send_login_email(request.email)
        return {"message": "Login link sent to your email", "status": "success"}
    except Exception as e:
        print(f"Login error: {str(e)}")
        # Return success anyway to avoid user enumeration security risks, or generic error
        return {"message": "Login initiated (Mock Mode if no SMTP configured)", "status": "success"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
