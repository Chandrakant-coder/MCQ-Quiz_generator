import React, { useState } from 'react';
import QuizCreator from './QuizCreator';
import QuizInterface from './QuizInterface';
import QuizResults from './QuizResults';
import { submitQuizAnswers } from '../../services/quizService';
import { recordQuizResult } from '../../services/performanceService';

function QuizApp({ onGenerateQuestions, isProcessing, questions, sessionId, onBack }) {
    const [currentScreen, setCurrentScreen] = useState('creator'); // 'creator', 'quiz', 'results'
    const [quizResults, setQuizResults] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [quizStartTime, setQuizStartTime] = useState(null);
    const [currentQuizSubject, setCurrentQuizSubject] = useState('General');
    const [currentQuizSettings, setCurrentQuizSettings] = useState({ numQuestions: 5, difficulty: 'Simple' });
    const [isRetest, setIsRetest] = useState(false);

    const handleFileUpload = (file, numQuestions = 5, subject = 'General', difficulty = 'Simple') => {
        // Store subject and settings for performance tracking and retests
        setCurrentQuizSubject(subject);
        setCurrentQuizSettings({ numQuestions, difficulty });
        setIsRetest(false);
        // Generate questions with user settings
        onGenerateQuestions(numQuestions, subject, difficulty, file);
    };

    // When questions are generated, move to quiz screen
    React.useEffect(() => {
        if (questions && questions.length > 0 && !isProcessing) {
            setCurrentScreen('quiz');
            setQuizStartTime(Date.now()); // Record start time
        }
    }, [questions, isProcessing]);

    const handleQuizSubmit = async (selectedAnswers) => {
        if (!sessionId) {
            alert('No session found. Please try again.');
            return;
        }

        setIsSubmitting(true);
        try {
            // Convert frontend format answers to backend format
            const backendAnswers = {};
            questions.forEach(question => {
                const selectedOptionLetter = selectedAnswers[question.id]; // This is A, B, C, or D
                if (selectedOptionLetter) {
                    // Get the actual text of the selected option
                    const selectedOptionText = question.options[selectedOptionLetter];
                    
                    // Validate that we have the option text
                    if (!selectedOptionText) {
                        console.error(`No option text found for question ${question.id}, letter ${selectedOptionLetter}`);
                        return;
                    }
                    
                    backendAnswers[question.id] = selectedOptionText.trim();
                    
                    console.log(`Question ${question.id}:`, {
                        selectedLetter: selectedOptionLetter,
                        selectedText: selectedOptionText,
                        correctLetter: question.correctAnswer,
                        correctText: question.correctAnswerText || 'Not available',
                        allOptions: question.options,
                        willSubmit: selectedOptionText.trim()
                    });
                }
            });

            console.log('Final submission data:', {
                sessionId,
                selectedAnswers,
                backendAnswers,
                questionsCount: questions.length
            });
            
            const response = await submitQuizAnswers(sessionId, backendAnswers);
            console.log('Quiz response:', response);
            
            const results = response.data;
            setQuizResults(results);
            
            // Record performance data only if passed or not a retest
            const timeSpent = quizStartTime ? Math.floor((Date.now() - quizStartTime) / 1000) : 0;
            const isPassed = results.percentage >= 65;
            
            // Only record performance if passed or if it's the first attempt
            if (isPassed || !isRetest) {
                recordQuizResult({
                    subject: currentQuizSubject,
                    totalQuestions: results.total_questions,
                    correctAnswers: results.score,
                    score: results.percentage,
                    timeSpent: timeSpent,
                    questions: questions,
                    isPassed: isPassed,
                    isRetest: isRetest
                });
            }
            
            setCurrentScreen('results');
        } catch (error) {
            console.error('Error submitting quiz:', error);
            alert('Failed to submit quiz. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleRetake = () => {
        setCurrentScreen('quiz');
        setQuizResults(null);
        setQuizStartTime(Date.now()); // Reset start time for retake
        setIsRetest(false);
    };

    const handleRetest = () => {
        // Generate new questions for retest
        setIsRetest(true);
        setQuizResults(null);
        setCurrentScreen('creator');
        // Trigger new question generation with same settings but different questions
        setTimeout(() => {
            onGenerateQuestions(
                currentQuizSettings.numQuestions, 
                currentQuizSubject, 
                currentQuizSettings.difficulty, 
                null // Will use the same file from parent
            );
        }, 100);
    };

    const handleHome = () => {
        setCurrentScreen('creator');
        setQuizResults(null);
        setQuizStartTime(null);
        setCurrentQuizSubject('General');
        setIsRetest(false);
        onBack(); // This will reset the questions in the parent component
    };

    const handleQuizClose = () => {
        setCurrentScreen('creator');
    };

    if (currentScreen === 'creator') {
        return (
            <QuizCreator
                onFileUpload={handleFileUpload}
                isProcessing={isProcessing}
            />
        );
    }

    if (currentScreen === 'quiz') {
        return (
            <QuizInterface
                questions={questions}
                onSubmit={handleQuizSubmit}
                onClose={handleQuizClose}
                isSubmitting={isSubmitting}
            />
        );
    }

    if (currentScreen === 'results' && quizResults) {
        return (
            <QuizResults
                results={quizResults}
                questions={questions}
                onRetake={handleRetake}
                onRetest={handleRetest}
                onHome={handleHome}
            />
        );
    }

    return null;
}

export default QuizApp;