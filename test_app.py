import unittest
import io
import os
import json
from app import app
from db import get_db, verify_user_password


def create_minimal_pdf(text_content):
    """Generate a minimal valid PDF byte stream with text content."""
    # Build a simple synthetic PDF
    stream = f"BT\n/F1 12 Tf\n72 712 Td\n({text_content}) Tj\nET"
    stream_len = len(stream)
    pdf = f"""%PDF-1.4
1 0 obj
<< /Type /Catalog /Pages 2 0 R >>
endobj
2 0 obj
<< /Type /Pages /Kids [3 0 R] /Count 1 >>
endobj
3 0 obj
<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>
endobj
4 0 obj
<< /Length {stream_len} >>
stream
{stream}
endstream
endobj
5 0 obj
<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>
endobj
xref
0 6
0000000000 65535 f 
0000000010 00000 n 
0000000060 00000 n 
0000000117 00000 n 
0000000243 00000 n 
0000000325 00000 n 
trailer
<< /Size 6 /Root 1 0 R >>
startxref
405
%%EOF"""
    return pdf.encode("latin1")


class TestAICareerMentor(unittest.TestCase):
    def setUp(self):
        self.app = app
        self.app.config['TESTING'] = True
        self.app.config['WTF_CSRF_ENABLED'] = False
        self.client = self.app.test_client()

    def test_01_public_routes_redirect_when_logged_out(self):
        # Index and History should redirect to /login
        res_index = self.client.get('/')
        self.assertEqual(res_index.status_code, 302)
        self.assertIn('/login', res_index.headers['Location'])

        res_history = self.client.get('/history')
        self.assertEqual(res_history.status_code, 302)
        self.assertIn('/login', res_history.headers['Location'])

    def test_02_static_and_info_routes(self):
        # /login, /register, /jobs, /interview, /results should be accessible
        for route in ['/login', '/register', '/jobs', '/interview', '/results']:
            res = self.client.get(route)
            self.assertEqual(res.status_code, 200, f"Route {route} failed with status {res.status_code}")

    def test_03_user_registration_and_login(self):
        test_email = "testuser_unique@example.com"
        test_pass = "SecurePass123!"

        # Register
        res_reg = self.client.post('/register', data={
            'fullname': 'Test Candidate',
            'email': test_email,
            'password': test_pass
        }, follow_redirects=True)
        self.assertEqual(res_reg.status_code, 200)

        # Login with wrong password
        res_fail = self.client.post('/login', data={
            'email': test_email,
            'password': 'WrongPassword'
        }, follow_redirects=True)
        self.assertIn(b"Invalid email or password", res_fail.data)

        # Login with correct password
        res_success = self.client.post('/login', data={
            'email': test_email,
            'password': test_pass
        }, follow_redirects=True)
        self.assertEqual(res_success.status_code, 200)
        self.assertIn(b"AI Resume Analyzer", res_success.data)

    def test_04_resume_upload_and_scoring(self):
        # Log in first
        with self.client.session_transaction() as sess:
            sess['user_email'] = "testuser_unique@example.com"
            sess['user_name'] = "Test Candidate"

        resume_text = (
            "Alice Smith Email: alice@example.com Phone: 555-019-2834 "
            "Profile Summary Experienced software engineer specializing in machine learning and data pipelines. "
            "Education: B.Tech in Computer Science from University. "
            "Experience: 4 years as a Python Developer at Tech Corp. "
            "Skills: Python, SQL, Machine Learning, TensorFlow, React, Linux, Docker, Git. "
            "Projects: Developed recommendation engine, implemented neural networks, built web applications. "
            "Certifications: AWS Certified Developer, Deep Learning Specialization. "
            "Achievements: Top developer award."
        )
        pdf_bytes = create_minimal_pdf(resume_text)

        data = {
            'resume': (io.BytesIO(pdf_bytes), 'Alice_Resume.pdf')
        }
        res = self.client.post('/', data=data, content_type='multipart/form-data')
        self.assertEqual(res.status_code, 200)
        self.assertIn(b"Content Score", res.data)
        self.assertIn(b"Format Score", res.data)

        # Verify history is populated
        res_hist = self.client.get('/history')
        self.assertEqual(res_hist.status_code, 200)
        self.assertIn(b"Alice_Resume.pdf", res_hist.data)


if __name__ == '__main__':
    unittest.main()

