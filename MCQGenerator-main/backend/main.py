"""
FastAPI Backend for MCQGen - Multiple Choice Question Generator
This backend provides REST endpoints for PDF upload, MCQ generation using Gemini AI,
and quiz evaluation functionality.

Features:
- PDF text extraction using PyMuPDF
- MCQ generation via Gemini API through LangChain
- Temporary storage of quiz sessions
- CORS support for React frontend integration
- Comprehensive error handling and logging
"""

import os
import json
import uuid
import traceback
from datetime import datetime, timedelta
from typing import Dict, List, Optional
import fitz  # PyMuPDF for better PDF extraction
from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from dotenv import load_dotenv

# Import your existing MCQ generation logic
import sys
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'src'))
from mcqgenrator.MCQGenrator import generate_evaluate_chain
from mcqgenrator.utils import get_table_data

# Load environment variables
load_dotenv()

# Initialize FastAPI app
app = FastAPI(
    title="MCQGen API",
    description="Backend API for Multiple Choice Question Generation from PDF files",
    version="1.0.0"
)

# Configure CORS for React frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage for quiz sessions (use Redis/Database in production)
quiz_sessions: Dict[str, Dict] = {}

# Response JSON template for MCQ generation
RESPONSE_JSON = {
    "1": {
        "no": "1",
        "mcq": "multiple choice questions",
        "options": {
            "a": "choice here",
            "b": "choice here", 
            "c": "choice here",
            "d": "choice here"
        },
        "correct": "correct answer"
    }
}

# Pydantic models for request/response validation
class MCQResponse(BaseModel):
    """Response model for generated MCQs"""
    questions: List[Dict]
    session_id: str
    total_questions: int

class SubmitAnswersRequest(BaseModel):
    """Request model for quiz submission"""
    session_id: str
    answers: Dict[str, str]  # question_id -> selected_answer

class ScoreResponse(BaseModel):
    """Response model for quiz evaluation"""
    score: int
    total_questions: int
    percentage: float
    correct_answers: Dict[str, str]
    user_answers: Dict[str, str]
    detailed_results: List[Dict]

def extract_text_from_pdf(file_content: bytes) -> str:
    """
    Extract text from PDF using PyMuPDF (fitz) for better text extraction
    
    Args:
        file_content: PDF file content as bytes
        
    Returns:
        Extracted text as string
        
    Raises:
        Exception: If PDF processing fails
    """
    try:
        # Open PDF from bytes
        pdf_document = fitz.open(stream=file_content, filetype="pdf")
        text = ""
        
        # Extract text from each page
        for page_num in range(pdf_document.page_count):
            page = pdf_document[page_num]
            text += page.get_text()
            
        pdf_document.close()
        
        if not text.strip():
            raise Exception("No text could be extracted from the PDF")
            
        return text
        
    except Exception as e:
        raise Exception(f"Error extracting text from PDF: {str(e)}")

def format_mcqs_for_frontend(table_data: List[Dict]) -> List[Dict]:
    """
    Convert MCQ table data to frontend-compatible format
    
    Args:
        table_data: List of MCQ dictionaries from utils.get_table_data()
        
    Returns:
        List of formatted MCQ dictionaries for frontend
    """
    formatted_questions = []
    
    for i, mcq_data in enumerate(table_data):
        # Parse options from "a-> option1 || b-> option2" format
        choices_str = mcq_data.get("Choices", "")
        options = []
        
        if choices_str:
            choice_parts = choices_str.split(" || ")
            for choice in choice_parts:
                if "->" in choice:
                    option_text = choice.split("->", 1)[1].strip()
                    options.append(option_text)
        
        # Ensure we have exactly 4 options
        while len(options) < 4:
            options.append(f"Option {len(options) + 1}")
        
        # Find the correct answer in the options
        correct_text = mcq_data.get("Correct", "").strip()
        
        # Initialize variables
        correct_answer_final = correct_text
        
        # Check if the correct answer is a letter (a, b, c, d) and convert to actual text
        if correct_text.lower() in ['a', 'b', 'c', 'd'] and len(correct_text) == 1:
            letter_index = ord(correct_text.lower()) - ord('a')
            if 0 <= letter_index < len(options):
                correct_answer_final = options[letter_index]
                print(f"Converted letter '{correct_text}' to option text: '{correct_answer_final}'")
            else:
                correct_answer_final = options[0] if options else correct_text
        else:
            # Clean and normalize the correct answer and options
            def normalize_text(text):
                return text.lower().strip().replace(".", "").replace(",", "").replace(":", "")
            
            correct_normalized = normalize_text(correct_text)
            
            # Try to find the best match
            best_match_score = 0
            
            for option in options[:4]:
                option_normalized = normalize_text(option)
                
                # Exact match (highest priority)
                if option_normalized == correct_normalized:
                    correct_answer_final = option
                    best_match_score = 100
                    break
                
                # Check if correct answer is contained in option or vice versa
                if correct_normalized in option_normalized:
                    if len(option_normalized) - len(correct_normalized) < best_match_score or best_match_score == 0:
                        correct_answer_final = option
                        best_match_score = len(option_normalized) - len(correct_normalized)
                elif option_normalized in correct_normalized:
                    if len(correct_normalized) - len(option_normalized) < best_match_score or best_match_score == 0:
                        correct_answer_final = option
                        best_match_score = len(correct_normalized) - len(option_normalized)
        
        formatted_question = {
            "id": str(i + 1),
            "question": mcq_data.get("MCQ", ""),
            "options": options[:4],  # Limit to 4 options
            "correct_answer": correct_answer_final
        }
        
        # Debug logging
        print(f"Question {i+1}:")
        print(f"  Original correct: '{correct_text}'")
        print(f"  Final correct: '{correct_answer_final}'")
        print(f"  Options: {options[:4]}")
        print("---")
        
        formatted_questions.append(formatted_question)
    
    return formatted_questions

def cleanup_old_sessions():
    """Remove quiz sessions older than 1 hour to prevent memory leaks"""
    current_time = datetime.now()
    expired_sessions = []
    
    for session_id, session_data in quiz_sessions.items():
        if current_time - session_data["created_at"] > timedelta(hours=1):
            expired_sessions.append(session_id)
    
    for session_id in expired_sessions:
        del quiz_sessions[session_id]

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "MCQGen API is running", "status": "healthy"}

@app.get("/health")
async def health_check():
    """Detailed health check with API key validation"""
    gemini_key = os.getenv("GEMINI_API_KEY")
    
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "gemini_api_configured": bool(gemini_key and gemini_key != "your_gemini_api_key_here"),
        "active_sessions": len(quiz_sessions)
    }

@app.post("/upload", response_model=MCQResponse)
async def upload_and_generate_mcqs(
    file: UploadFile = File(...),
    mcq_count: int = Form(5),
    subject: str = Form("General"),
    tone: str = Form("Simple")
):
    """
    Upload PDF file and generate MCQs using Gemini AI
    
    Args:
        file: PDF file upload
        mcq_count: Number of MCQs to generate (3-20)
        subject: Subject area for the MCQs
        tone: Complexity level (Simple, Medium, Hard)
        
    Returns:
        MCQResponse with generated questions and session ID
        
    Raises:
        HTTPException: For various error conditions
    """
    
    # Validate file type
    if not (file.filename.lower().endswith('.pdf') or file.filename.lower().endswith('.txt')):
        raise HTTPException(status_code=400, detail="Only PDF and TXT files are supported")
    
    # Validate MCQ count
    if not (3 <= mcq_count <= 20):
        raise HTTPException(status_code=400, detail="MCQ count must be between 3 and 20")
    
    # Check if Gemini API key is configured
    if not os.getenv("GEMINI_API_KEY") or os.getenv("GEMINI_API_KEY") == "your_gemini_api_key_here":
        raise HTTPException(status_code=500, detail="Gemini API key not configured")
    
    try:
        # Read and extract text from PDF
        file_content = await file.read()
        
        if len(file_content) == 0:
            raise HTTPException(status_code=400, detail="Uploaded file is empty")
        
        # Extract text based on file type
        if file.filename.lower().endswith('.pdf'):
            extracted_text = extract_text_from_pdf(file_content)
        else:  # .txt file
            extracted_text = file_content.decode('utf-8')
        
        if len(extracted_text.strip()) < 100:
            raise HTTPException(status_code=400, detail="PDF contains insufficient text for MCQ generation")
        
        # Generate MCQs using your existing chain
        response = generate_evaluate_chain({
            "text": extracted_text,
            "number": mcq_count,
            "subject": subject,
            "tone": tone,
            "response_json": json.dumps(RESPONSE_JSON)
        })
        
        if not isinstance(response, dict) or "quiz" not in response:
            raise HTTPException(status_code=500, detail="Failed to generate MCQs from AI model")
        
        # Parse the quiz data
        quiz_data = response.get("quiz")
        table_data = get_table_data(quiz_data)
        
        if not table_data or len(table_data) == 0:
            raise HTTPException(status_code=500, detail="No valid MCQs could be parsed from AI response")
        
        # Format for frontend
        formatted_questions = format_mcqs_for_frontend(table_data)
        
        # Create session - store the same format that's returned to frontend
        session_id = str(uuid.uuid4())
        quiz_sessions[session_id] = {
            "questions": formatted_questions,  # This should match what frontend expects
            "created_at": datetime.now(),
            "subject": subject,
            "tone": tone,
            "review": response.get("review", "")
        }
        
        print(f"Created session {session_id} with {len(formatted_questions)} questions")
        print(f"Total sessions now: {len(quiz_sessions)}")
        print(f"Session keys: {list(quiz_sessions.keys())}")
        
        # Cleanup old sessions
        cleanup_old_sessions()
        
        print(f"After cleanup - Total sessions: {len(quiz_sessions)}")
        print(f"Session keys after cleanup: {list(quiz_sessions.keys())}")
        
        return MCQResponse(
            questions=formatted_questions,
            session_id=session_id,
            total_questions=len(formatted_questions)
        )
        
    except HTTPException:
        raise
    except Exception as e:
        print(f"Error in upload_and_generate_mcqs: {str(e)}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")

@app.post("/submit", response_model=ScoreResponse)
async def submit_quiz(request: SubmitAnswersRequest):
    """
    Evaluate quiz answers and return score with detailed results
    
    Args:
        request: SubmitAnswersRequest with session_id and user answers
        
    Returns:
        ScoreResponse with score, percentage, and detailed results
        
    Raises:
        HTTPException: If session not found or invalid
    """
    
    # Validate session exists
    if request.session_id not in quiz_sessions:
        raise HTTPException(status_code=404, detail="Quiz session not found or expired")
    
    session_data = quiz_sessions[request.session_id]
    questions = session_data["questions"]
    
    try:
        correct_count = 0
        detailed_results = []
        correct_answers = {}
        
        # Evaluate each question
        for question in questions:
            question_id = question["id"]
            correct_answer = question["correct_answer"]
            user_answer = request.answers.get(question_id, "")
            
            # Normalize answers for comparison
            def normalize_answer(text):
                return text.lower().strip().replace(".", "").replace(",", "").replace(":", "")
            
            user_normalized = normalize_answer(user_answer)
            correct_normalized = normalize_answer(correct_answer)
            
            # Check for exact match or containment
            is_correct = (user_normalized == correct_normalized or 
                         user_normalized in correct_normalized or 
                         correct_normalized in user_normalized)
            
            # Debug logging
            print(f"Question {question_id}:")
            print(f"  User answer: '{user_answer}'")
            print(f"  Correct answer: '{correct_answer}'")
            print(f"  User (normalized): '{user_normalized}'")
            print(f"  Correct (normalized): '{correct_normalized}'")
            print(f"  Is correct: {is_correct}")
            print("---")
            
            if is_correct:
                correct_count += 1
            
            # Store correct answers for response
            correct_answers[question_id] = correct_answer
            
            # Detailed result for this question
            detailed_results.append({
                "question_id": question_id,
                "question": question["question"],
                "user_answer": user_answer,
                "correct_answer": correct_answer,
                "is_correct": is_correct,
                "options": question["options"]
            })
        
        total_questions = len(questions)
        percentage = (correct_count / total_questions) * 100 if total_questions > 0 else 0
        
        return ScoreResponse(
            score=correct_count,
            total_questions=total_questions,
            percentage=round(percentage, 2),
            correct_answers=correct_answers,
            user_answers=request.answers,
            detailed_results=detailed_results
        )
        
    except Exception as e:
        print(f"Error in submit_quiz: {str(e)}")
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Error evaluating quiz: {str(e)}")

@app.get("/session/{session_id}")
async def get_session_info(session_id: str):
    """
    Get information about a quiz session
    
    Args:
        session_id: UUID of the quiz session
        
    Returns:
        Session information including questions and metadata
    """
    
    if session_id not in quiz_sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    
    session_data = quiz_sessions[session_id]
    
    return {
        "session_id": session_id,
        "total_questions": len(session_data["questions"]),
        "subject": session_data["subject"],
        "tone": session_data["tone"],
        "created_at": session_data["created_at"].isoformat(),
        "review": session_data.get("review", "")
    }

@app.delete("/session/{session_id}")
async def delete_session(session_id: str):
    """
    Delete a quiz session to free up memory
    
    Args:
        session_id: UUID of the quiz session to delete
    """
    
    if session_id in quiz_sessions:
        del quiz_sessions[session_id]
        return {"message": "Session deleted successfully"}
    else:
        raise HTTPException(status_code=404, detail="Session not found")

if __name__ == "__main__":
    import uvicorn
    
    # Run the server
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )