import React, { useState } from 'react';
import { CheckCircle, XCircle, RotateCcw, Home, Award, TrendingUp, Brain, Star, AlertTriangle, BookOpen, Lightbulb } from 'lucide-react';
import Header from '../layout/Header';

function QuizResults({ results, questions, userAnswers, onRetake, onHome, onRetest }) {
    const { score, total_questions, percentage } = results;
    const [showExplanations, setShowExplanations] = useState({});
    
    const needsRetest = percentage < 65;
    const isPassed = percentage >= 65;
    
    const getScoreColor = () => {
        if (percentage >= 80) return 'text-green-600';
        if (percentage >= 60) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getScoreBgColor = () => {
        if (percentage >= 80) return 'bg-green-50 border-green-200';
        if (percentage >= 60) return 'bg-yellow-50 border-yellow-200';
        return 'bg-red-50 border-red-200';
    };

    const generateExplanation = (question, correctAnswer, userAnswer) => {
        // Generate contextual explanations based on the question content
        const questionLower = question.toLowerCase();
        
        if (questionLower.includes('cpu') || questionLower.includes('processor')) {
            return " The CPU (Central Processing Unit) is the main component that executes instructions and performs calculations in a computer system.";
        }
        if (questionLower.includes('ram') || questionLower.includes('memory')) {
            return " RAM (Random Access Memory) provides temporary storage that the CPU uses to store data and programs currently being processed.";
        }
        if (questionLower.includes('programming') || questionLower.includes('language')) {
            return " Different programming languages are designed for specific purposes and have unique features that make them suitable for particular applications.";
        }
        if (questionLower.includes('database') || questionLower.includes('sql')) {
            return " Databases are organized collections of data, and SQL is the standard language used to interact with relational databases.";
        }
        if (questionLower.includes('network') || questionLower.includes('internet')) {
            return " Computer networks enable communication and data sharing between different devices and systems.";
        }
        
        // Generic explanation
        return " This concept is fundamental to understanding the topic. Review the material related to this question to strengthen your knowledge.";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <Header />
            
            {/* Results Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4 py-6">
                    <div className="text-center">
                        <div className="flex items-center justify-center space-x-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                                <Award className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900">Quiz Results</h1>
                        </div>
                        <p className="text-gray-600">
                            Great job completing the quiz! Here's how you performed.
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Score Card */}
                <div className={`rounded-3xl p-8 text-center mb-6 border-2 ${getScoreBgColor()}`}>
                    <div className={`text-6xl font-bold mb-2 ${getScoreColor()}`}>
                        {percentage}%
                    </div>
                    <div className="text-lg text-gray-700 mb-4">
                        {score} out of {total_questions} correct
                    </div>
                    
                    {isPassed ? (
                        <div className="flex items-center justify-center space-x-2 text-green-600">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">
                                {percentage >= 80 ? 'Excellent! Quiz Passed!' : 'Good Job! Quiz Passed!'}
                            </span>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center space-x-2 text-red-600">
                            <AlertTriangle className="w-5 h-5" />
                            <span className="font-medium">Score below 65% - Retest Required</span>
                        </div>
                    )}
                </div>

                {/* Retest Notice */}
                {needsRetest && (
                    <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-2xl p-6 mb-6">
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                <AlertTriangle className="w-6 h-6 text-red-600" />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-red-800 mb-2">Retest Required</h3>
                                <p className="text-red-700 mb-4">
                                    Your score is below the passing threshold of 65%. You need to retake the quiz with different questions to improve your understanding.
                                </p>
                                <div className="flex space-x-3">
                                    <button
                                        onClick={onRetest}
                                        className="bg-red-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-700 transition-colors duration-200 flex items-center space-x-2"
                                    >
                                        <RotateCcw className="w-4 h-4" />
                                        <span>Take Retest (New Questions)</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Question Review */}
                <div className="space-y-4 mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
                        <BookOpen className="w-5 h-5 text-blue-600" />
                        <span>Detailed Review</span>
                    </h3>
                    
                    {results.detailed_results?.map((result, index) => {
                        const isCorrect = result.is_correct;
                        const showExplanation = showExplanations[result.question_id];
                        
                        return (
                            <div
                                key={result.question_id}
                                className={`p-6 rounded-2xl border-2 transition-all duration-300 ${
                                    isCorrect
                                        ? 'border-green-200 bg-green-50'
                                        : 'border-red-200 bg-red-50'
                                }`}
                            >
                                <div className="flex items-start space-x-4 mb-4">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        isCorrect ? 'bg-green-500' : 'bg-red-500'
                                    }`}>
                                        {isCorrect ? (
                                            <CheckCircle className="w-5 h-5 text-white" />
                                        ) : (
                                            <XCircle className="w-5 h-5 text-white" />
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-semibold text-gray-900 mb-3 text-lg">
                                            Q{index + 1}: {result.question}
                                        </p>
                                        
                                        {/* Answer Options Display */}
                                        <div className="space-y-2 mb-4">
                                            {result.options?.map((option, optIndex) => {
                                                const isUserAnswer = option === result.user_answer;
                                                const isCorrectAnswer = option === result.correct_answer;
                                                
                                                return (
                                                    <div
                                                        key={optIndex}
                                                        className={`p-3 rounded-lg border-2 ${
                                                            isCorrectAnswer
                                                                ? 'border-green-400 bg-green-100'
                                                                : isUserAnswer && !isCorrect
                                                                ? 'border-red-400 bg-red-100'
                                                                : 'border-gray-200 bg-gray-50'
                                                        }`}
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                                                isCorrectAnswer
                                                                    ? 'border-green-500 bg-green-500'
                                                                    : isUserAnswer && !isCorrect
                                                                    ? 'border-red-500 bg-red-500'
                                                                    : 'border-gray-300'
                                                            }`}>
                                                                {isCorrectAnswer && <CheckCircle className="w-3 h-3 text-white" />}
                                                                {isUserAnswer && !isCorrect && <XCircle className="w-3 h-3 text-white" />}
                                                            </div>
                                                            <span className={`font-medium ${
                                                                isCorrectAnswer ? 'text-green-800' :
                                                                isUserAnswer && !isCorrect ? 'text-red-800' : 'text-gray-700'
                                                            }`}>
                                                                {option}
                                                            </span>
                                                            {isCorrectAnswer && (
                                                                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded-full font-medium">
                                                                    Correct
                                                                </span>
                                                            )}
                                                            {isUserAnswer && !isCorrect && (
                                                                <span className="text-xs bg-red-200 text-red-800 px-2 py-1 rounded-full font-medium">
                                                                    Your Answer
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Explanation for Wrong Answers */}
                                        {!isCorrect && (
                                            <div className="mt-4">
                                                <button
                                                    onClick={() => setShowExplanations(prev => ({
                                                        ...prev,
                                                        [result.question_id]: !prev[result.question_id]
                                                    }))}
                                                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-3"
                                                >
                                                    <Lightbulb className="w-4 h-4" />
                                                    <span className="font-medium">
                                                        {showExplanation ? 'Hide Explanation' : 'Show Explanation'}
                                                    </span>
                                                </button>
                                                
                                                {showExplanation && (
                                                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                                                        <h4 className="font-semibold text-blue-900 mb-2 flex items-center space-x-2">
                                                            <Brain className="w-4 h-4" />
                                                            <span>Explanation</span>
                                                        </h4>
                                                        <p className="text-blue-800 leading-relaxed">
                                                            The correct answer is <strong>{result.correct_answer}</strong>. 
                                                            {generateExplanation(result.question, result.correct_answer, result.user_answer)}
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    {isPassed ? (
                        // Passed - Show normal options
                        <>
                            <button
                                onClick={onRetake}
                                className="w-full bg-green-600 text-white py-4 rounded-2xl font-semibold hover:bg-green-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                            >
                                <RotateCcw className="w-5 h-5" />
                                <span>Practice Again</span>
                            </button>
                            
                            <button
                                onClick={onHome}
                                className="w-full bg-white text-green-600 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-colors duration-200 border-2 border-green-600 flex items-center justify-center space-x-2"
                            >
                                <Home className="w-5 h-5" />
                                <span>Create New Quiz</span>
                            </button>
                        </>
                    ) : (
                        // Failed - Show retest options
                        <>
                            <button
                                onClick={onRetest}
                                className="w-full bg-red-600 text-white py-4 rounded-2xl font-semibold hover:bg-red-700 transition-colors duration-200 flex items-center justify-center space-x-2 animate-pulse"
                            >
                                <AlertTriangle className="w-5 h-5" />
                                <span>Required: Take Retest (New Questions)</span>
                            </button>
                            
                            <button
                                onClick={onRetake}
                                className="w-full bg-gray-600 text-white py-4 rounded-2xl font-semibold hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center space-x-2"
                            >
                                <RotateCcw className="w-5 h-5" />
                                <span>Practice Same Questions</span>
                            </button>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default QuizResults;