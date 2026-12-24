import os
import unittest
from fastapi.testclient import TestClient
from server import app

class BackendTest(unittest.TestCase):
    def setUp(self):
        os.environ["VOICENOVA_DEV_TOKEN"]="testing-only-token"
        os.environ.pop("OPENAI_API_KEY",None)
        os.environ.pop("VOICENOVA_MODEL",None)
        self.client=TestClient(app)
        self.headers={"X-Dev-Token":"testing-only-token"}
    def post(self,endpoint,data):
        return self.client.post("/v1/"+endpoint,json=data,headers=self.headers)
    def test_health(self):
        self.assertEqual(self.client.get("/health").json()["status"],"ok")
    def test_auth(self):
        self.assertEqual(self.client.post("/v1/profile",json={}).status_code,401)
    def test_profile(self):
        r=self.post("profile",{"answers":{"name":"Anu"},"typed":"Likes books","voice":"Prefers quiet","phraseNotes":"I want water","routineNotes":"Brush teeth"})
        self.assertEqual(r.status_code,200)
        for value in ["Anu","Likes books","Prefers quiet","I want water","Brush teeth"]:self.assertIn(value,r.json()["summary"])
    def test_clarify(self):
        r=self.post("clarify",{"pictures":["I","Home"]})
        self.assertEqual(len(r.json()["options"]),3)
        self.assertIn("I want to go home.",r.json()["options"])
    def test_explain(self):
        text="Utilize a water bottle then commence washing hands."
        r=self.post("explain",{"text":text})
        self.assertEqual(r.json()["original"],text)
        self.assertEqual(len(r.json()["steps"]),2)
        self.assertIn("Use",r.json()["simple"])
        self.assertEqual(r.json()["source"],"server")
    def test_ocr_without_model(self):
        self.assertEqual(self.post("scan",{"image":"abcd","mime":"image/jpeg"}).status_code,503)
    def test_schema(self):
        self.assertEqual(self.post("explain",{"text":""}).status_code,422)
if __name__=="__main__": unittest.main()
