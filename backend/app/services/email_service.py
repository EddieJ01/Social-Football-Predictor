import os
from dotenv import load_dotenv
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

load_dotenv()



def send_reset_email(recipient_email: str, token: str):
    reset_url = f"http://localhost:5173/reset-password?token={token}"

    message = Mail(
        from_email=os.environ.get('VERIFIED_SENDER_EMAIL'),
        to_emails=recipient_email,
        subject='Reset your password',
        html_content=f"""
            <p>Click the link below to reset your password. This link expires in 30 minutes.</p>
            <p><a href="{reset_url}">Reset Password</a></p>
        """
    )
    try:
        sg = SendGridAPIClient(api_key=os.environ.get('SENDGRID_API_KEY'))
        response = sg.send(message)
        print(response.status_code)
    except Exception as e:
        print(e.message)