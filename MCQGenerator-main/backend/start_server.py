#!/usr/bin/env python3
"""
Startup script for MCQGen FastAPI Backend
This script provides an easy way to start the server with proper configuration.
"""

import os
import sys
import subprocess
from pathlib import Path

def check_requirements():
    """Check if all required packages are installed"""
    try:
        import fastapi
        import uvicorn
        import fitz  # PyMuPDF
        from dotenv import load_dotenv
        print("✓ All required packages are installed")
        return True
    except ImportError as e:
        print(f"✗ Missing required package: {e}")
        print("Please run: pip install -r requirements.txt")
        return False

def check_env_file():
    """Check if .env file exists and has required variables"""
    env_path = Path(__file__).parent.parent / ".env"
    
    if not env_path.exists():
        print(f"✗ .env file not found at {env_path}")
        print("Please create a .env file with your GEMINI_API_KEY")
        return False
    
    # Load and check environment variables
    from dotenv import load_dotenv
    load_dotenv(env_path)
    
    gemini_key = os.getenv("GEMINI_API_KEY")
    if not gemini_key or gemini_key == "your_gemini_api_key_here":
        print("✗ GEMINI_API_KEY not properly configured in .env file")
        print("Please set your actual Gemini API key in the .env file")
        return False
    
    print("✓ Environment configuration is valid")
    return True

def start_server(host="0.0.0.0", port=8000, reload=True):
    """Start the FastAPI server"""
    print(f"🚀 Starting MCQGen FastAPI server...")
    print(f"   Host: {host}")
    print(f"   Port: {port}")
    print(f"   Reload: {reload}")
    print(f"   API Docs: http://localhost:{port}/docs")
    print(f"   Health Check: http://localhost:{port}/health")
    print("\n" + "="*50)
    
    try:
        import uvicorn
        uvicorn.run(
            "main:app",
            host=host,
            port=port,
            reload=reload,
            log_level="info"
        )
    except KeyboardInterrupt:
        print("\n🛑 Server stopped by user")
    except Exception as e:
        print(f"❌ Error starting server: {e}")

def main():
    """Main function to run all checks and start server"""
    print("MCQGen FastAPI Backend Startup")
    print("=" * 40)
    
    # Check if we're in the right directory
    if not Path("main.py").exists():
        print("❌ main.py not found. Please run this script from the backend directory.")
        sys.exit(1)
    
    # Run checks
    if not check_requirements():
        sys.exit(1)
    
    if not check_env_file():
        sys.exit(1)
    
    # Parse command line arguments
    import argparse
    parser = argparse.ArgumentParser(description="Start MCQGen FastAPI Backend")
    parser.add_argument("--host", default="0.0.0.0", help="Host to bind to")
    parser.add_argument("--port", type=int, default=8000, help="Port to bind to")
    parser.add_argument("--no-reload", action="store_true", help="Disable auto-reload")
    
    args = parser.parse_args()
    
    # Start server
    start_server(
        host=args.host,
        port=args.port,
        reload=not args.no_reload
    )

if __name__ == "__main__":
    main()