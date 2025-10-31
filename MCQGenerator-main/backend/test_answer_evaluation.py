#!/usr/bin/env python3
"""
Test script to verify answer evaluation logic
"""

import requests
import json

API_BASE_URL = "http://localhost:8000"

def test_answer_evaluation():
    print("Testing Answer Evaluation Logic")
    print("=" * 50)
    
    # First, generate some questions
    print("1. Generating questions...")
    
    # Create a simple test file content
    test_content = """
    Computer Science Fundamentals
    
    The CPU (Central Processing Unit) is the brain of the computer that executes instructions.
    RAM (Random Access Memory) is temporary storage used by the CPU.
    A hard drive provides permanent storage for data and programs.
    Python is a popular programming language used for web development and data science.
    """
    
    # Write test content to file
    with open("test_content.txt", "w") as f:
        f.write(test_content)
    
    # Upload and generate questions
    with open("test_content.txt", "rb") as f:
        files = {"file": ("test.txt", f, "text/plain")}
        data = {
            "mcq_count": "3",
            "subject": "Computer Science",
            "tone": "Simple"
        }
        
        response = requests.post(f"{API_BASE_URL}/upload", files=files, data=data)
    
    if response.status_code != 200:
        print(f"❌ Upload failed: {response.status_code}")
        print(response.text)
        return
    
    upload_data = response.json()
    session_id = upload_data["session_id"]
    questions = upload_data["questions"]
    
    print(f"✅ Generated {len(questions)} questions")
    print(f"Session ID: {session_id}")
    
    # Check session immediately after creation
    session_check = requests.get(f"{API_BASE_URL}/session/{session_id}")
    print(f"Session check status: {session_check.status_code}")
    if session_check.status_code == 200:
        print(f"Session data: {session_check.json()}")
    
    # Test all questions with correct answers at once
    print("\n2. Testing all correct answers...")
    
    # Prepare all correct answers
    all_correct_answers = {}
    for question in questions:
        print(f"Question {question['id']}: {question['question'][:60]}...")
        print(f"Options: {question['options']}")
        print(f"Correct answer: {question['correct_answer']}")
        all_correct_answers[question['id']] = question['correct_answer']
    
    print(f"\nSubmitting all answers: {all_correct_answers}")
    
    # Submit all correct answers
    submit_response = requests.post(f"{API_BASE_URL}/submit", json={
        "session_id": session_id,
        "answers": all_correct_answers
    })
    
    if submit_response.status_code == 200:
        result = submit_response.json()
        print(f"\n✅ Submit successful!")
        print(f"Score: {result['score']}/{result['total_questions']} ({result['percentage']}%)")
        
        print("\nDetailed results:")
        for detailed in result['detailed_results']:
            print(f"Question {detailed['question_id']}:")
            print(f"  User answer: '{detailed['user_answer']}'")
            print(f"  Expected: '{detailed['correct_answer']}'")
            print(f"  Result: {'✅ CORRECT' if detailed['is_correct'] else '❌ WRONG'}")
            
            if not detailed['is_correct']:
                print(f"  ⚠️  ISSUE: Correct answer marked as wrong!")
    else:
        print(f"❌ Submit failed: {submit_response.status_code}")
        print(f"Error: {submit_response.text}")
    
    # Clean up
    import os
    if os.path.exists("test_content.txt"):
        os.remove("test_content.txt")
    
    print("\n" + "=" * 50)
    print("Answer evaluation test completed!")

if __name__ == "__main__":
    test_answer_evaluation()