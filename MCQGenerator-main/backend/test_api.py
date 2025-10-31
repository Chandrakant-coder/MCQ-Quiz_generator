#!/usr/bin/env python3
"""
Test script for MCQGen FastAPI Backend
This script tests the main API endpoints to ensure everything is working correctly.
"""

import requests
import json
import time
from pathlib import Path

# Configuration
API_BASE_URL = "http://localhost:8000"
TEST_PDF_PATH = "../test.txt"  # We'll use the existing test.txt file for testing

def test_health_check():
    """Test the health check endpoint"""
    print("🔍 Testing health check endpoint...")
    
    try:
        response = requests.get(f"{API_BASE_URL}/health")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Health check passed")
            print(f"  Status: {data.get('status')}")
            print(f"  Gemini API configured: {data.get('gemini_api_configured')}")
            print(f"  Active sessions: {data.get('active_sessions')}")
            return True
        else:
            print(f"✗ Health check failed: {response.status_code}")
            return False
            
    except requests.exceptions.ConnectionError:
        print("✗ Cannot connect to server. Is it running?")
        return False
    except Exception as e:
        print(f"✗ Health check error: {e}")
        return False

def create_test_pdf():
    """Create a simple test PDF content for testing"""
    test_content = """
    Computer Science Fundamentals
    
    A computer is an electronic device that processes data according to a set of instructions called a program. 
    The main components of a computer include the Central Processing Unit (CPU), Random Access Memory (RAM), 
    and storage devices.
    
    The CPU is often called the "brain" of the computer because it executes instructions and performs calculations. 
    Modern CPUs can execute billions of instructions per second.
    
    RAM is temporary storage that holds data and programs currently being used by the CPU. Unlike permanent storage, 
    RAM loses its contents when the computer is turned off.
    
    Programming languages are used to write instructions for computers. Popular programming languages include 
    Python, JavaScript, Java, and C++. Each language has its own syntax and is suited for different types of applications.
    
    Databases are organized collections of data that can be easily accessed, managed, and updated. 
    SQL (Structured Query Language) is commonly used to interact with relational databases.
    """
    
    # Write test content to a text file (since we don't have a PDF)
    test_file_path = Path("test_content.txt")
    with open(test_file_path, "w", encoding="utf-8") as f:
        f.write(test_content)
    
    return test_file_path

def test_upload_endpoint():
    """Test the PDF upload and MCQ generation endpoint"""
    print("\n📤 Testing upload endpoint...")
    
    # Create test file
    test_file_path = create_test_pdf()
    
    try:
        # Prepare the request
        with open(test_file_path, "rb") as f:
            files = {"file": ("test.txt", f, "text/plain")}
            data = {
                "mcq_count": "3",
                "subject": "Computer Science",
                "tone": "Simple"
            }
            
            print("  Uploading file and generating MCQs...")
            response = requests.post(f"{API_BASE_URL}/upload", files=files, data=data)
        
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Upload successful")
            print(f"  Session ID: {data.get('session_id')}")
            print(f"  Total questions: {data.get('total_questions')}")
            
            # Print first question as example
            questions = data.get('questions', [])
            if questions:
                first_q = questions[0]
                print(f"  Sample question: {first_q.get('question', '')[:100]}...")
            
            return data.get('session_id'), questions
        else:
            print(f"✗ Upload failed: {response.status_code}")
            print(f"  Error: {response.text}")
            return None, None
            
    except Exception as e:
        print(f"✗ Upload error: {e}")
        return None, None
    finally:
        # Clean up test file
        if test_file_path.exists():
            test_file_path.unlink()

def test_submit_endpoint(session_id, questions):
    """Test the quiz submission endpoint"""
    print("\n📝 Testing submit endpoint...")
    
    if not session_id or not questions:
        print("✗ No session ID or questions available for testing")
        return False
    
    try:
        # Create sample answers (just pick first option for each question)
        answers = {}
        for question in questions:
            question_id = question.get('id')
            first_option = question.get('options', [''])[0]
            answers[question_id] = first_option
        
        # Submit the quiz
        payload = {
            "session_id": session_id,
            "answers": answers
        }
        
        print(f"  Submitting answers for {len(answers)} questions...")
        response = requests.post(f"{API_BASE_URL}/submit", json=payload)
        
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Submit successful")
            print(f"  Score: {data.get('score')}/{data.get('total_questions')}")
            print(f"  Percentage: {data.get('percentage')}%")
            return True
        else:
            print(f"✗ Submit failed: {response.status_code}")
            print(f"  Error: {response.text}")
            return False
            
    except Exception as e:
        print(f"✗ Submit error: {e}")
        return False

def test_session_info_endpoint(session_id):
    """Test the session info endpoint"""
    print("\n📋 Testing session info endpoint...")
    
    if not session_id:
        print("✗ No session ID available for testing")
        return False
    
    try:
        response = requests.get(f"{API_BASE_URL}/session/{session_id}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Session info retrieved")
            print(f"  Subject: {data.get('subject')}")
            print(f"  Tone: {data.get('tone')}")
            print(f"  Total questions: {data.get('total_questions')}")
            return True
        else:
            print(f"✗ Session info failed: {response.status_code}")
            return False
            
    except Exception as e:
        print(f"✗ Session info error: {e}")
        return False

def main():
    """Run all API tests"""
    print("MCQGen API Test Suite")
    print("=" * 40)
    
    # Test 1: Health check
    if not test_health_check():
        print("\n❌ Health check failed. Please ensure the server is running.")
        return
    
    # Test 2: Upload and generate MCQs
    session_id, questions = test_upload_endpoint()
    
    if session_id:
        # Test 3: Submit quiz
        test_submit_endpoint(session_id, questions)
        
        # Test 4: Get session info
        test_session_info_endpoint(session_id)
    
    print("\n" + "=" * 40)
    print("🎉 API testing completed!")
    print("\nIf all tests passed, your backend is ready for frontend integration.")
    print(f"API Documentation: {API_BASE_URL}/docs")

if __name__ == "__main__":
    main()