# ExamPrep AI - Your Study Companion

A modern, AI-powered chatbot application designed to help students prepare for ESE (Engineering Services) and MSE (Management Services) exams. Upload PPT or PDF files and get personalized practice questions and explanations.

## 🚀 Features

- **File Upload**: Drag & drop support for PPT, PPTX, and PDF files
- **AI Chatbot**: Interactive chat interface for asking questions about study materials
- **MCQ Generation**: Automatically generate multiple choice questions using Gemini AI
- **Interactive Quiz**: Click to select answers, show/hide correct answers and explanations
- **Firebase Authentication**: Secure user authentication system
- **Modern UI**: Beautiful, responsive design built with React and Tailwind CSS
- **Real-time Processing**: Live feedback during file processing and question generation

## 🛠️ Tech Stack

### Frontend
- **React 18** with JSX
- **Tailwind CSS** for styling
- **Vite** as build tool
- **Firebase Authentication**
- **Lucide React** for icons
- **Axios** for HTTP requests

### Backend
- **FastAPI** for REST API
- **Python** with async/await
- **LangChain** for AI integration
- **Google Gemini AI** for MCQ generation
- **PyPDF2** for PDF processing
- **python-pptx** for PowerPoint processing

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (version 16 or higher)
- Python 3.8+ with conda
- npm or yarn package manager
- Google Gemini API key (for AI-powered MCQ generation)

## 🔑 Environment Setup

### Backend Setup

1. Activate your conda environment:
```bash
conda activate GenAI
```

2. Navigate to backend directory:
```bash
cd backend
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the backend directory:
```env
GEMINI_API_KEY=your_actual_gemini_api_key_here
```

To get a Gemini API key:
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Create a new API key
4. Copy the key and add it to your backend `.env` file

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd exam-prep-chatbot
```

### 2. Start Backend Server

First, start the backend API server:

```bash
# Activate your conda environment
conda activate GenAI

# Navigate to backend
cd backend

# Install dependencies (if not already done)
pip install -r requirements.txt

# Start the server
python app.py
```

The backend API will be available at `http://localhost:8000`

### 3. Start Frontend

In a new terminal window:

```bash
# Navigate back to project root
cd ..

# Install frontend dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be available at `http://localhost:3000` or `http://localhost:3001`

### 4. Build for Production

```bash
npm run build
```

### 5. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
Project/
├── src/                    # Frontend React application
│   ├── components/         # React components
│   │   ├── Header.jsx     # Navigation header
│   │   ├── FileUpload.jsx # File upload interface
│   │   ├── ChatInterface.jsx # Chatbot interface
│   │   ├── QuestionGenerator.jsx # Practice question generator
│   │   └── Footer.jsx     # Footer component
│   ├── pages/             # Page components
│   ├── services/          # API services
│   ├── App.jsx            # Main application component
│   └── main.jsx           # Application entry point
├── backend/               # Python FastAPI backend
│   ├── services/          # Business logic
│   │   └── mcq_service.py # MCQ generation service
│   ├── app.py             # FastAPI application
│   ├── requirements.txt   # Python dependencies
│   └── README.md          # Backend documentation
└── README.md              # Main project documentation
```

## 🎯 How It Works

1. **Upload Study Material**: Users can upload PPT, PPTX, or PDF files (max 50MB)
2. **Backend Processing**: The Python backend extracts text from uploaded files
3. **AI Generation**: Google Gemini AI generates MCQs using LangChain
4. **Interactive Quiz**: Users can answer questions and see explanations
5. **Real-time Feedback**: Immediate feedback on answers and detailed explanations

## 🎨 Customization

### Colors
The application uses a custom color palette defined in `tailwind.config.js`:

- Primary colors: Blue shades for main UI elements
- Secondary colors: Gray shades for text and borders
- Accent colors: Various colors for different question types and difficulty levels

### Styling
Custom CSS classes are defined in `src/index.css`:

- `.btn-primary`: Primary button styling
- `.btn-secondary`: Secondary button styling
- `.card`: Card container styling
- `.input-field`: Input field styling

## 🔧 Configuration

### Vite Configuration
The build tool is configured in `vite.config.js` with:
- React plugin support
- Development server on port 3000
- Auto-browser opening

### Tailwind Configuration
Custom Tailwind settings in `tailwind.config.js`:
- Custom color palette
- Custom animations and keyframes
- Responsive design utilities

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

The layout automatically adjusts from a 3-column grid on large screens to a single-column layout on mobile devices.

## 🚀 Deployment

### Build the Application
```bash
npm run build
```

### Deploy to Static Hosting
The built files in the `dist/` folder can be deployed to any static hosting service like:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the FAQ section
2. Review the documentation
3. Open an issue on GitHub
4. Contact the development team

## 🔮 Future Enhancements

- [ ] User authentication and progress tracking
- [ ] Multiple file upload support
- [ ] Advanced question types (MCQ, True/False)
- [ ] Study schedule recommendations
- [ ] Performance analytics
- [ ] Mobile app version
- [ ] Integration with learning management systems

---

**Made with ❤️ for students preparing for competitive exams**
