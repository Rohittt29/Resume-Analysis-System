from pydantic import BaseModel, EmailStr
from typing import List, Optional, Dict

class UploadResponse(BaseModel):
    filename: str
    extracted_text: str

class AnalyzeRequest(BaseModel):
    resume_text: str
    job_description: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr

class SkillGap(BaseModel):
    missing_skills: List[str]
    match_percentage: float

class ResumeScore(BaseModel):
    overall_score: int
    ats_score: int
    strength_breakdown: Dict[str, int] # e.g. {"skills": 80, "experience": 60}

class AnalysisResponse(BaseModel):
    skills: List[str]
    experience_years: float
    score: ResumeScore
    insights: List[str]
    skill_gap: Optional[SkillGap] = None
