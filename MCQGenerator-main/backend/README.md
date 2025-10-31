# MCQGen FastAPI Backend

A robust FastAPI backend for generating Multiple Choice Questions (MCQs) from PDF files using Google Gemini AI through LangChain.

## 🚀 Features

- **PDF Text Extraction**: Advanced text extraction using PyMuPDF for better accuracy
- **AI-Powered MCQ Generation**: Uses Google Gemini AI via LangChain to generate contextual MCQs
- **RESTful API**: Clean REST endpoints for upload, generation, and evaluation
- **Session Management**: Temporary storage of quiz sessions with automatic cleanup
- **CORS Support**: Ready for React frontend integration
- **Comprehensive Error Handling**: Detailed error messages and logging
- **Input Validation**: Pydantic models for request/response validation
- **Health Monitoring**: Health check endpoints for monitoring

## 📋 Prerequisites

- Python 3.8 or higher
- Google Gemini API key
- pip or conda package manager

## 🔧 Installation

### 1. Clone and Navigate

```bash
cd MCQGenerator-main/backend
```

### 2. Create Virtual Environment (Recommended)

```bash
# Using conda
conda create -n mcqgen python=3.9
conda activate mcqgen

# Or using venv
python -m venv mcqgen_env
source mcqgen_env/bin/activate  # On Windows: mcqgen_env\Scripts\activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Setup

Create a `.env` file in the backend directory:

```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

**Get your Gemini API key:**
1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy and paste it into your `.env` file

## 🚀 Running the Server

### Development Mode

```bash
python main.py
```

Or using uvicorn directly:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

The API will be available at:
- **API Base URL**: `http://localhost:8000`
- **Interactive Docs**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 📚 API Endpoints

### 1. Health Check

```http
GET /
GET /health
```

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "gemini_api_configured": true,
  "active_sessions": 3
}
```

### 2. Upload PDF and Generate MCQs

```http
POST /upload
```

**Parameters:**
- `file` (form-data): PDF file to upload
- `mcq_count` (form-data): Number of MCQs to generate (3-20)
- `subject` (form-data): Subject area (e.g., "Computer Science")
- `tone` (form-data): Complexity level ("Simple", "Medium", "Hard")

**Example Request (curl):**
```bash
curl -X POST "http://localhost:8000/upload" \
  -F "file=@sample.pdf" \
  -F "mcq_count=5" \
  -F "subject=Computer Science" \
  -F "tone=Simple"
```

**Response:**
```json
{
  "questions": [
    {
      "id": "1",
      "question": "What is the primary function of a CPU?",
      "options": [
        "Store data permanently",
        "Execute instructions and perform calculations",
        "Display graphics",
        "Connect to internet"
      ],
      "correct_answer": "Execute instructions and perform calculations"
    }
  ],
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "total_questions": 5
}
```

### 3. Submit Quiz Answers

```http
POST /submit
```

**Request Body:**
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

**Response:**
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
  "detailed_results": [
    {
      "question_id": "1",
      "question": "What is the primary function of a CPU?",
      "user_answer": "Execute instructions and perform calculations",
      "correct_answer": "Execute instructions and perform calculations",
      "is_correct": true,
      "options": ["..."]
    }
  ]
}
```

### 4. Get Session Information

```http
GET /session/{session_id}
```

**Response:**
```json
{
  "session_id": "550e8400-e29b-41d4-a716-446655440000",
  "total_questions": 5,
  "subject": "Computer Science",
  "tone": "Simple",
  "created_at": "2024-01-15T10:25:00.000Z",
  "review": "Questions are well-structured and appropriate for beginners."
}
```

### 5. Delete Session

```http
DELETE /session/{session_id}
```

**Response:**
```json
{
  "message": "Session deleted successfully"
}
```

## 🔗 Frontend Integration

### Using Axios (Recommended)

```javascript
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

// Upload PDF and generate MCQs
const uploadPDF = async (file, mcqCount, subject, tone) => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('mcq_count', mcqCount);
  formData.append('subject', subject);
  formData.append('tone', tone);

  const response = await axios.post(`${API_BASE_URL}/upload`, formData);
  return response.data;
};

// Submit quiz answers
const submitQuiz = async (sessionId, answers) => {
  const response = await axios.post(`${API_BASE_URL}/submit`, {
    session_id: sessionId,
    answers: answers
  });
  return response.data;
};
```

### Using Fetch API

```javascript
// Upload PDF
const uploadPDF = async (file, mcqCount, subject, tone) => {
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
```

## 🏗️ Project Structure

```
backend/
├── main.py                 # FastAPI application
├── requirements.txt        # Python dependencies
├── README.md              # This file
├── examples/              # Example responses and integration code
│   ├── example_responses.json
│   └── frontend_integration.js
└── .env                   # Environment variables (create this)
```

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `GEMINI_API_KEY` | Google Gemini API key | Yes | - |

### API Configuration

- **Max file size**: 50MB (configurable in FastAPI)
- **Supported formats**: PDF only
- **MCQ count range**: 3-20 questions
- **Session timeout**: 1 hour (automatic cleanup)
- **CORS origins**: localhost:3000, localhost:3001, localhost:5173

## 🔍 Error Handling

The API returns detailed error messages with appropriate HTTP status codes:

- **400 Bad Request**: Invalid file format, missing parameters, insufficient text
- **404 Not Found**: Session not found or expired
- **500 Internal Server Error**: AI generation failures, server errors

Example error response:
```json
{
  "detail": "Only PDF files are supported"
}
```

## 📊 Monitoring and Logging

### Health Check

Monitor API health at `/health` endpoint:

```bash
curl http://localhost:8000/health
```

### Logging

The application logs important events:
- File uploads and processing
- MCQ generation requests
- Session creation and cleanup
- Error occurrences

## 🚀 Deployment

### Docker Deployment

Create `Dockerfile`:

```dockerfile
FROM python:3.9-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t mcqgen-backend .
docker run -p 8000:8000 --env-file .env mcqgen-backend
```

### Production Considerations

1. **Use a production ASGI server**: Gunicorn with Uvicorn workers
2. **Set up proper logging**: Use structured logging with log aggregation
3. **Add rate limiting**: Prevent abuse of the API
4. **Use a proper database**: Replace in-memory storage with Redis/PostgreSQL
5. **Set up monitoring**: Use tools like Prometheus and Grafana
6. **Configure HTTPS**: Use reverse proxy like Nginx
7. **Environment secrets**: Use proper secret management

## 🧪 Testing

### Manual Testing

Test the upload endpoint:
```bash
curl -X POST "http://localhost:8000/upload" \
  -F "file=@test.pdf" \
  -F "mcq_count=3" \
  -F "subject=Test" \
  -F "tone=Simple"
```

### Automated Testing

Run tests (if implemented):
```bash
pytest
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **"Gemini API key not configured"**
   - Ensure `.env` file exists with valid `GEMINI_API_KEY`
   - Check API key is not the placeholder value

2. **"No text could be extracted from PDF"**
   - Ensure PDF contains selectable text (not just images)
   - Try a different PDF file

3. **"Failed to generate MCQs from AI model"**
   - Check your Gemini API quota and billing
   - Verify internet connection
   - Try with simpler/shorter text

4. **CORS errors from frontend**
   - Ensure your frontend URL is in the CORS origins list
   - Check if backend is running on correct port

### Getting Help

- Check the FastAPI interactive docs at `/docs`
- Review the example integration code
- Check server logs for detailed error messages
- Ensure all dependencies are properly installed

---

**Happy coding! 🚀**