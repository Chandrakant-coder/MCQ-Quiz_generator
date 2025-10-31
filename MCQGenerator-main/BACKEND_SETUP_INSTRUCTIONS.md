# MCQGen Backend Setup Instructions

Complete setup guide for the FastAPI backend that generates MCQs from PDF files using Google Gemini AI.

## 🎯 Quick Start

### 1. Navigate to Backend Directory
```bash
cd MCQGenerator-main/backend
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure Environment
Your `.env` file is already configured with the Gemini API key. If you need to change it:
```bash
# Edit the .env file in the root directory (MCQGenerator-main/.env)
GEMINI_API_KEY=your_new_api_key_here
```

### 4. Start the Server
```bash
python start_server.py
```

Or directly with uvicorn:
```bash
python main.py
```

### 5. Test the API
```bash
python test_api.py
```

## 🌐 API Endpoints

Once running, your backend will be available at:

- **Base URL**: `http://localhost:8000`
- **Interactive Docs**: `http://localhost:8000/docs`
- **Health Check**: `http://localhost:8000/health`

### Main Endpoints:

1. **POST /upload** - Upload PDF and generate MCQs
2. **POST /submit** - Submit quiz answers for evaluation  
3. **GET /session/{session_id}** - Get session information
4. **DELETE /session/{session_id}** - Delete session
5. **GET /health** - Health check

## 🔗 Frontend Integration

### React/JavaScript Example

```javascript
// Upload PDF and generate MCQs
const uploadPDF = async (file, mcqCount = 5, subject = 'General', tone = 'Simple') => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('mcq_count', mcqCount);
  formData.append('subject', subject);
  formData.append('tone', tone);

  const response = await fetch('http://localhost:8000/upload', {
    method: 'POST',
    body: formData
  });
  
  return await response.json();
};

// Submit quiz answers
const submitQuiz = async (sessionId, answers) => {
  const response = await fetch('http://localhost:8000/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      session_id: sessionId,
      answers: answers
    })
  });
  
  return await response.json();
};
```

### Example Request/Response

**Upload Request:**
```bash
curl -X POST "http://localhost:8000/upload" \
  -F "file=@document.pdf" \
  -F "mcq_count=5" \
  -F "subject=Computer Science" \
  -F "tone=Simple"
```

**Upload Response:**
```json
{
  "questions": [
    {
      "id": "1",
      "question": "What is the primary function of a CPU?",
      "options": [
        "Store data permanently",
        "Execute instructions and perform calculations", 
        "Display graphics on screen",
        "Connect to the internet"
      ],
      "correct_answer": "Execute instructions and perform calculations"
    }
  ],
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "total_questions": 5
}
```

**Submit Request:**
```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "answers": {
    "1": "Execute instructions and perform calculations",
    "2": "JavaScript",
    "3": "Random Access Memory"
  }
}
```

**Submit Response:**
```json
{
  "score": 3,
  "total_questions": 3,
  "percentage": 100.0,
  "correct_answers": {
    "1": "Execute instructions and perform calculations",
    "2": "JavaScript",
    "3": "Random Access Memory"
  },
  "user_answers": {
    "1": "Execute instructions and perform calculations", 
    "2": "JavaScript",
    "3": "Random Access Memory"
  },
  "detailed_results": [...]
}
```

## 🛠️ Key Features

### PDF Processing
- Uses PyMuPDF for superior text extraction
- Supports complex PDF layouts
- Validates PDF content before processing

### AI Integration  
- Google Gemini AI via LangChain
- Contextual MCQ generation
- Customizable difficulty levels
- Quality review of generated questions

### Session Management
- Temporary storage of quiz sessions
- Automatic cleanup after 1 hour
- UUID-based session identification

### Error Handling
- Comprehensive input validation
- Detailed error messages
- Proper HTTP status codes

### CORS Support
- Pre-configured for React development servers
- Supports localhost:3000, localhost:3001, localhost:5173

## 📁 File Structure

```
backend/
├── main.py                    # FastAPI application
├── requirements.txt           # Python dependencies  
├── start_server.py           # Server startup script
├── test_api.py               # API testing script
├── README.md                 # Detailed documentation
└── examples/                 # Integration examples
    ├── example_responses.json
    └── frontend_integration.js
```

## 🔧 Configuration Options

### Environment Variables
- `GEMINI_API_KEY`: Your Google Gemini API key (required)

### API Parameters
- **mcq_count**: 3-20 questions (default: 5)
- **subject**: Any subject area (default: "General")  
- **tone**: "Simple", "Medium", or "Hard" (default: "Simple")

### Server Configuration
- **Host**: 0.0.0.0 (all interfaces)
- **Port**: 8000 (configurable)
- **CORS**: Enabled for frontend integration
- **File size limit**: 50MB
- **Session timeout**: 1 hour

## 🚨 Troubleshooting

### Common Issues

1. **"Cannot connect to server"**
   ```bash
   # Check if server is running
   curl http://localhost:8000/health
   
   # Start server if not running
   python start_server.py
   ```

2. **"Gemini API key not configured"**
   ```bash
   # Check .env file exists and has valid key
   cat ../env
   
   # Update with your actual API key
   GEMINI_API_KEY=your_actual_key_here
   ```

3. **"No text could be extracted from PDF"**
   - Ensure PDF contains selectable text (not scanned images)
   - Try a different PDF file
   - Check PDF file size (max 50MB)

4. **"Failed to generate MCQs"**
   - Check Gemini API quota and billing
   - Verify internet connection
   - Try with shorter/simpler text

5. **CORS errors from frontend**
   - Ensure frontend URL is in CORS origins list
   - Check backend is running on port 8000

### Debug Mode

Run with debug logging:
```bash
uvicorn main:app --reload --log-level debug
```

### Test Individual Components

```bash
# Test health check only
curl http://localhost:8000/health

# Test with sample file
python test_api.py
```

## 🚀 Production Deployment

### Using Docker

1. Create `Dockerfile`:
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

2. Build and run:
```bash
docker build -t mcqgen-backend .
docker run -p 8000:8000 --env-file .env mcqgen-backend
```

### Production Considerations

- Use Gunicorn with Uvicorn workers for better performance
- Set up proper logging and monitoring
- Use Redis or database for session storage
- Configure HTTPS with reverse proxy
- Set up rate limiting and security headers

## 📞 Support

If you encounter issues:

1. Check the server logs for detailed error messages
2. Verify all dependencies are installed correctly
3. Ensure your Gemini API key is valid and has quota
4. Test with the provided `test_api.py` script
5. Check the interactive API docs at `/docs`

## 🎉 Success!

If everything is working correctly:

- ✅ Health check returns status "healthy"
- ✅ PDF upload generates MCQs successfully  
- ✅ Quiz submission returns accurate scores
- ✅ No CORS errors from frontend
- ✅ API documentation accessible at `/docs`

Your backend is now ready for frontend integration! 🚀

---

**Next Steps:**
1. Integrate with your React frontend using the provided examples
2. Test the complete flow: upload → generate → answer → submit
3. Customize the MCQ generation parameters as needed
4. Deploy to production when ready