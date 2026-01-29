import re
from typing import List, Optional, Dict

try:
    import spacy
    try:
        nlp = spacy.load("en_core_web_sm")
    except:
        import subprocess
        # Try to download interactively or just fail gracefully
        # subprocess.run(["python", "-m", "spacy", "download", "en_core_web_sm"])
        # nlp = spacy.load("en_core_web_sm")
        print("SpaCy model not found. Using dummy NLP.")
        nlp = None
except ImportError:
    print("SpaCy not installed. Using dummy NLP.")
    nlp = None
    spacy = None

COMMON_SKILLS = {
    "python", "java", "javascript", "react", "c++", "aws", "docker", "kubernetes",
    "sql", "nosql", "machine learning", "fastapi", "django", "flask", "node.js",
    "typescript", "html", "css", "git", "ci/cd", "agile", "scrum", "communication",
    "leadership", "project management", "sales", "marketing", "pandas", "numpy",
    "pytorch", "tensorflow", "nlp", "statistics"
}

class MLService:
    def analyze(self, text: str, job_description: Optional[str] = None):
        if nlp:
            doc = nlp(text)
        else:
            # Dummy doc
            class DummyDoc:
                def __init__(self, t): self.text = t
            doc = DummyDoc(text)
        
        extracted_skills = self._extract_skills(doc)
        experience_years = self._extract_experience(text)
        
        # Calculate Scores
        strength_breakdown = {
            "skills": min(len(extracted_skills) * 5, 100),
            "experience": min(int(experience_years * 10), 100),
            "education": 80, # Placeholder logic
            "formatting": 90 # Placeholder logic
        }
        
        overall_score = sum(strength_breakdown.values()) // len(strength_breakdown)
        ats_score = self._calculate_ats_score(text, extracted_skills)
        
        skill_gap = None
        if job_description:
            if nlp:
                jd_doc = nlp(job_description)
            else:
                jd_doc = DummyDoc(job_description)
                
            jd_skills = self._extract_skills(jd_doc)
            missing = [skill for skill in jd_skills if skill not in extracted_skills]
            match_pct = ((len(jd_skills) - len(missing)) / len(jd_skills)) * 100 if jd_skills else 100
            skill_gap = {
                "missing_skills": missing,
                "match_percentage": round(match_pct, 1)
            }

        return {
            "skills": list(extracted_skills),
            "experience_years": experience_years,
            "score": {
                "overall_score": overall_score,
                "ats_score": ats_score,
                "strength_breakdown": strength_breakdown
            },
            "insights": self._generate_insights(overall_score, extracted_skills),
            "skill_gap": skill_gap
        }

    def _extract_skills(self, doc) -> set:
        skills = set()
        # Simple keyword matching for now (more robust entity linking in production)
        text_lower = doc.text.lower()
        for skill in COMMON_SKILLS:
            if skill in text_lower:
                skills.add(skill)
        return skills

    def _extract_experience(self, text: str) -> float:
        # Heuristic: Find years mentions or date ranges
        # This is a complex task, using a very simple regex for demo
        years_matches = re.findall(r'(\d+)\+?\s*years?', text.lower())
        if years_matches:
            return max([float(y) for y in years_matches])
        return 0.0

    def _calculate_ats_score(self, text: str, skills: set) -> int:
        score = 50
        if len(skills) > 5: score += 20
        if len(text.split()) > 200: score += 10
        if "@" in text: score += 10 # Email present
        if any(term in text.lower() for term in ["education", "experience", "skills"]): score += 10
        return min(score, 100)

    def _generate_insights(self, score: int, skills: set) -> List[str]:
        insights = []
        if score < 70:
            insights.append("Consider adding more detailed descriptions of your projects.")
        if len(skills) < 5:
            insights.append("Your skills section seems sparse. Add more technical skills.")
        if score > 80:
            insights.append("Overall strong resume!")
        return insights
