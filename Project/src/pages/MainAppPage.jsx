// import React, { useState } from 'react';
// import Header from '../components/layout/Header';
// import Footer from '../components/layout/Footer';
// import FileUpload from '../components/core/FileUpload';
// import ChatInterface from '../components/core/ChatInterface';
// import QuestionGenerator from '../components/core/QuestionGenerator';
// import { generateMcqsFromFile, sendChatMessage } from '../services/quizService'; // We will create this

// export default function MainAppPage() {
//     const [uploadedFile, setUploadedFile] = useState(null);
//     const [isProcessing, setIsProcessing] = useState(false);
//     const [chatHistory, setChatHistory] = useState([]);
//     const [generatedQuestions, setGeneratedQuestions] = useState([]);

//     // Keep all your handle... functions here
//     const handleFileUpload = (file) => {
//         setUploadedFile(file);
//         // ... rest of your logic, soon to be API calls
//     };

//     const handleGenerateQuestions = async () => {
//         if (!uploadedFile) return;
//         setIsProcessing(true);
//         try {
//             // EXAMPLE API CALL
//             // const response = await generateMcqsFromFile(uploadedFile);
//             // setGeneratedQuestions(response.data.questions);
//             console.log("Generating questions...");
//         } catch (error) {
//             console.error("Error generating questions:", error);
//         } finally {
//             setIsProcessing(false);
//         }
//     };

//     const handleChatMessage = (message) => {
//         // ... your chat logic
//     };

//     return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//             <Header />
//             <main className="container mx-auto px-4 py-8 max-w-7xl">
//                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//                     <div className="lg:col-span-1">
//                         <FileUpload onFileUpload={handleFileUpload} isProcessing={isProcessing} />
//                         {uploadedFile && (
//                             <QuestionGenerator onGenerateQuestions={handleGenerateQuestions} isProcessing={isProcessing} questions={generatedQuestions} />
//                         )}
//                     </div>
//                     <div className="lg:col-span-2">
//                         <ChatInterface chatHistory={chatHistory} onSendMessage={handleChatMessage} uploadedFile={uploadedFile} />
//                     </div>
//                 </div>
//             </main>
//             <Footer />
//         </div>
//     );
// }
import React, { useState } from 'react';
import QuizApp from '../components/quiz/QuizApp';

// All the state and logic for your main app now lives here!
export default function MainAppPage() {
    // 1. Paste your useState hooks here
    const [isProcessing, setIsProcessing] = useState(false);
    const [generatedQuestions, setGeneratedQuestions] = useState([]);
    const [currentSessionId, setCurrentSessionId] = useState(null);



    const handleGenerateQuestions = async (numQuestions = 5, subject = 'General', tone = 'Simple', file) => {
        console.log('handleGenerateQuestions called with:', { numQuestions, subject, tone });
        
        // Use current uploaded file if no file provided (for retests)
        const fileToUse = file || uploadedFile;
        if (!fileToUse) {
            alert('Please upload a file first');
            return;
        }

        // Show a loading spinner
        setIsProcessing(true);
        // Clear any previously generated questions
        setGeneratedQuestions([]);

        try {
            // Create FormData to send file to backend
            const formData = new FormData();
            formData.append('file', fileToUse);
            formData.append('mcq_count', numQuestions.toString());
            formData.append('subject', subject);
            formData.append('tone', tone);
            
            // Add a timestamp to ensure different questions for retests
            formData.append('seed', Date.now().toString());

            // Call backend API to generate MCQs
            const response = await fetch('http://localhost:8000/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                throw new Error('Failed to generate questions');
            }

            const data = await response.json();
            console.log('Generated MCQs:', data.questions);

            // Transform backend response to match frontend component format
            const transformedQuestions = data.questions.map((q, index) => {
                console.log('Processing question:', {
                    question: q.question,
                    options: q.options,
                    correct_answer: q.correct_answer
                });

                // Find which option matches the correct answer with better matching
                let correctOptionIndex = q.options.findIndex(option => 
                    option.toLowerCase().trim() === q.correct_answer.toLowerCase().trim()
                );
                
                // If exact match fails, try partial matching
                if (correctOptionIndex === -1) {
                    correctOptionIndex = q.options.findIndex(option => {
                        const optionNorm = option.toLowerCase().trim();
                        const correctNorm = q.correct_answer.toLowerCase().trim();
                        return optionNorm.includes(correctNorm) || correctNorm.includes(optionNorm);
                    });
                }
                
                console.log('Correct option index:', correctOptionIndex, 'for answer:', q.correct_answer);
                
                if (correctOptionIndex === -1) {
                    console.error('Could not find correct answer in options!', {
                        correct_answer: q.correct_answer,
                        options: q.options
                    });
                    correctOptionIndex = 0; // Default to first option if no match found
                }
                
                const correctOptionLetter = ['A', 'B', 'C', 'D'][correctOptionIndex];

                const transformedQuestion = {
                    id: q.id || (index + 1).toString(),
                    question: q.question,
                    options: {
                        'A': q.options[0] || '',
                        'B': q.options[1] || '',
                        'C': q.options[2] || '',
                        'D': q.options[3] || ''
                    },
                    correctAnswer: correctOptionLetter,
                    correctAnswerText: q.correct_answer, // Store original text for debugging
                    type: 'conceptual',
                    difficulty: 'medium',
                    explanation: `The correct answer is ${q.correct_answer}`
                };

                console.log('Transformed question:', transformedQuestion);
                return transformedQuestion;
            });

            // Update state with the transformed questions and session ID
            setGeneratedQuestions(transformedQuestions);
            setCurrentSessionId(data.session_id);

            console.log('Questions generated successfully:', data.questions.length);
        } catch (error) {
            console.error('Error generating questions:', error);
            alert('Error generating questions. Please make sure the backend server is running.');
        } finally {
            setIsProcessing(false);
        }
    };

    // 3. Paste your main application JSX here
    return (
        <QuizApp
            onGenerateQuestions={handleGenerateQuestions}
            isProcessing={isProcessing}
            questions={generatedQuestions}
            sessionId={currentSessionId}
            onBack={() => {
                setGeneratedQuestions([]);
                setCurrentSessionId(null);
            }}
        />
    );
}