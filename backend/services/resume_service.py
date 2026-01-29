import io
from fastapi import UploadFile

class ResumeService:
    async def extract_text(self, file: UploadFile) -> str:
        content = await file.read()
        file_ext = file.filename.split('.')[-1].lower()
        
        text = ""
        try:
            if file_ext == 'pdf':
                text = self._extract_from_pdf(content)
            elif file_ext in ['docx', 'doc']:
                text = self._extract_from_docx(content)
            else:
                raise ValueError("Unsupported file format. Please upload PDF or DOCX.")
        except ImportError as e:
            print(f"Extraction library missing: {e}")
            return "Error: Backend missing PDF/DOCX libraries. Please install requirements."
        except Exception as e:
             print(f"Extraction failed: {str(e)}")
             # Return mock text for demo if extraction fails (e.g. on Windows with missing binary deps)
             return f"MOCK RESUME CONTENT. Extraction failed: {str(e)}. Skills: Python, React, FastAPI."

        return self._clean_text(text)

    def _extract_from_pdf(self, content: bytes) -> str:
        try:
            from pdfminer.high_level import extract_text as extract_pdf_text
            with io.BytesIO(content) as f:
                return extract_pdf_text(f)
        except ImportError:
            raise ImportError("pdfminer.six")

    def _extract_from_docx(self, content: bytes) -> str:
        try:
            import docx
            with io.BytesIO(content) as f:
                doc = docx.Document(f)
                return "\n".join([para.text for para in doc.paragraphs])
        except ImportError:
            raise ImportError("python-docx")

    def _clean_text(self, text: str) -> str:
        # Basic cleaning
        return " ".join(text.split()).strip()
