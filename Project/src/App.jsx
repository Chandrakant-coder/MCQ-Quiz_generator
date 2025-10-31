// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// import Header from './components/Header.jsx';
// import FileUpload from './components/FileUpload.jsx';
// import ChatInterface from './components/ChatInterface.jsx';
// import QuestionGenerator from './components/QuestionGenerator.jsx';
// import Footer from './components/Footer.jsx';
// import AuthPage from './components/AuthPage.jsx';
// import LandingPage from './components/LandingPage.jsx';
// import { useAuth } from './hooks/useAuth.js';

// // Main App Component with Router
// function App() {
//     return (
//         <Router>
//             <AppContent />
//         </Router>
//     );
// }

// // App Content Component
// function AppContent() {
//     const { user, loading } = useAuth();
//     const [uploadedFile, setUploadedFile] = useState(null);
//     const [isProcessing, setIsProcessing] = useState(false);
//     const [chatHistory, setChatHistory] = useState([]);
//     const [generatedQuestions, setGeneratedQuestions] = useState([]);

//     // App Logic Functions
//     const handleFileUpload = (file) => {
//         setUploadedFile(file);
//         setIsProcessing(true);
//         setTimeout(() => {
//             setIsProcessing(false);
//             setChatHistory([
//                 {
//                     id: 1,
//                     type: 'bot',
//                     message: `Great! I've analyzed your ${file.type === 'application/pdf' ? 'PDF' : 'PowerPoint'} file "${file.name}". I'm ready to help you prepare for your exam. Ask me any questions about the content, or I can generate practice questions for you!`,
//                     timestamp: new Date().toLocaleTimeString()
//                 }
//             ]);
//         }, 2000);
//     };

//     const handleChatMessage = (message) => {
//         const userMessage = {
//             id: chatHistory.length + 1,
//             type: 'user',
//             message: message,
//             timestamp: new Date().toLocaleTimeString()
//         };
//         setChatHistory(prev => [...prev, userMessage]);
//         setTimeout(() => {
//             const botResponse = {
//                 id: chatHistory.length + 2,
//                 type: 'bot',
//                 message: `I understand you're asking about "${message}". Based on the content I analyzed, here's what I can tell you...`,
//                 timestamp: new Date().toLocaleTimeString()
//             };
//             setChatHistory(prev => [...prev, botResponse]);
//         }, 1000);
//     };

//     const handleGenerateQuestions = () => {
//         setIsProcessing(true);
//         setTimeout(() => {
//             const questions = [
//                 { id: 1, question: "What are the key concepts discussed in the uploaded material?", type: "conceptual", difficulty: "medium" },
//                 { id: 2, question: "How would you apply the principles mentioned in the document to solve real-world problems?", type: "application", difficulty: "hard" },
//                 { id: 3, question: "Compare and contrast the different approaches mentioned in the material.", type: "analysis", difficulty: "medium" }
//             ];
//             setGeneratedQuestions(questions);
//             setIsProcessing(false);
//         }, 3000);
//     };

//     // Show loading spinner while checking authentication
//     if (loading) {
//         return (
//             <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
//                 <div className="text-center">
//                     <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600 mx-auto"></div>
//                     <p className="mt-4 text-gray-600">Loading...</p>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <Routes>
//             {/* Landing Page Route */}
//             <Route path="/" element={
//                 <LandingPage />
//             } />

//             {/* Auth Page Route */}
//             <Route path="/auth" element={
//                 user ? <Navigate to="/app" replace /> : <AuthPage />
//             } />

//             {/* Protected App Route */}
//             <Route path="/app" element={
//                 user ? (
//                     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//                         <Header />
//                         <main className="container mx-auto px-4 py-8 max-w-7xl">
//                             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                                 <div className="lg:col-span-1">
//                                     <FileUpload onFileUpload={handleFileUpload} isProcessing={isProcessing} />
//                                     {uploadedFile && (
//                                         <QuestionGenerator onGenerateQuestions={handleGenerateQuestions} isProcessing={isProcessing} questions={generatedQuestions} />
//                                     )}
//                                 </div>
//                                 <div className="lg:col-span-2">
//                                     <ChatInterface chatHistory={chatHistory} onSendMessage={handleChatMessage} uploadedFile={uploadedFile} />
//                                 </div>
//                             </div>
//                         </main>
//                         <Footer />
//                     </div>
//                 ) : (
//                     <Navigate to="/auth" replace />
//                 )
//             } />

//             {/* Catch all route - redirect to landing page */}
//             <Route path="*" element={<Navigate to="/" replace />} />
//         </Routes>
//     );
// }

// export default App;
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import MainAppPage from './pages/MainAppPage'; // <-- Import the new page
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  // This component's only job is to control routing.
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/auth"
        element={user ? <Navigate to="/app" replace /> : <AuthPage />}
      />
      <Route
        path="/app"
        element={user ? <MainAppPage /> : <Navigate to="/auth" replace />} // <-- Use your new MainAppPage component here
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;