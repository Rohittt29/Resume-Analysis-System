import os
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from dotenv import load_dotenv
from pydantic import EmailStr

load_dotenv()

class EmailService:
    def __init__(self):
        self.conf = ConnectionConfig(
            MAIL_USERNAME=os.getenv("MAIL_USERNAME", "apikey"), # Default or Env
            MAIL_PASSWORD=os.getenv("MAIL_PASSWORD", ""),
            MAIL_FROM=os.getenv("MAIL_FROM", "noreply@resumeai.com"),
            MAIL_PORT=int(os.getenv("MAIL_PORT", 587)),
            MAIL_SERVER=os.getenv("MAIL_SERVER", "smtp.gmail.com"), # Default to Gmail or configured
            MAIL_STARTTLS=True,
            MAIL_SSL_TLS=False,
            USE_CREDENTIALS=True,
            VALIDATE_CERTS=True
        )

    async def send_login_email(self, email: EmailStr):
        html = """
        <html>
            <body style="font-family: Arial, sans-serif; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
                    <h2 style="color: #7c3aed;">Welcome to ResumeAI</h2>
                    <p>Hello,</p>
                    <p>We received a login attempt for your account.</p>
                    <p>Click the button below to sign in securely:</p>
                    <a href="#" style="display: inline-block; background-color: #7c3aed; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; font-weight: bold;">
                        Secure Login
                    </a>
                    <p style="margin-top: 20px; font-size: 12px; color: #666;">
                        If you didn't request this, you can safely ignore this email.
                    </p>
                </div>
            </body>
        </html>
        """

        message = MessageSchema(
            subject="ResumeAI Request Login",
            recipients=[email],
            body=html,
            subtype=MessageType.html
        )

        fm = FastMail(self.conf)
        
        try:
            # Only try sending if credentials exist, otherwise log it (to prevent crashing for user without SMTP)
            if self.conf.MAIL_USERNAME and self.conf.MAIL_PASSWORD: 
                await fm.send_message(message)
                return True
            else:
                print(f"MOCK EMAIL SENT TO: {email}")
                print("Tip: Configure .env with MAIL_USERNAME and MAIL_PASSWORD to send real emails.")
                return False
        except Exception as e:
            print(f"Failed to send email: {e}")
            raise e
