#!/usr/bin/env python3
"""
Test script to verify Gemini API integration
"""

import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI

def test_gemini_connection():
    """Test if Gemini API is working correctly"""
    load_dotenv()
    
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key:
        print("❌ GEMINI_API_KEY not found in .env file")
        print("Please create a .env file with: GEMINI_API_KEY=your_api_key_here")
        return False
    
    try:
        # The model name was corrected to the API's format.
        # Use a model name like 'gemini-1.5-pro' or 'gemini-1.5-flash'.
        llm = ChatGoogleGenerativeAI(google_api_key=api_key, model="gemini-1.5-flash", temperature=0.3)
        response = llm.invoke("Hello! Can you respond with 'Gemini API is working!'")
        print("✅ Gemini API connection successful!")
        print(f"Response: {response.content}")
        return True
    except Exception as e:
        print(f"❌ Error connecting to Gemini API: {e}")
        return False

if __name__ == "__main__":
    print("Testing Gemini API integration...")
    test_gemini_connection()
