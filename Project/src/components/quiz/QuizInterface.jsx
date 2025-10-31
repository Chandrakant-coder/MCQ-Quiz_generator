import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Clock, ChevronLeft, ChevronRight, BookOpen, Brain, Award, Target, CheckCircle } from 'lucide-react';
import Header from '../layout/Header';

function QuizInterface({ questions, onSubmit, onClose }) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(questions.length * 60); // 1 minute per question

    // Timer effect
    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
            return () => clearTimeout(timer);
        } else if (timeLeft === 0) {
            // Auto-submit when time runs out
            handleSubmit();
        }
    }, [timeLeft]);

    const currentQuestion = questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === questions.length - 1;
    const hasAnswered = selectedAnswers[currentQuestion?.id];

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleAnswerSelect = (optionKey) => {
        setSelectedAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: optionKey
        }));
    };

    const handleNext = () => {
        if (isLastQuestion) {
            handleSubmit();
        } else {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    const handlePrevious = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        onSubmit(selectedAnswers);
    };

    const getProgressPercentage = () => {
        return ((currentQuestionIndex + 1) / questions.length) * 100;
    };

    if (!currentQuestion) return null;

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <Header />
            
            {/* Quiz Progress Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg">
                                <Target className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">
                                    Question {currentQuestionIndex + 1} of {questions.length}
                                </h2>
                                <p className="text-sm text-gray-600">
                                    {Math.round(getProgressPercentage())}% Complete
                                </p>
                            </div>
                        </div>
                        
                        {/* Timer */}
                        <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
                            timeLeft <= 60 
                                ? 'bg-gradient-to-r from-red-100 to-red-200 border-red-300 animate-pulse' 
                                : timeLeft <= 180
                                ? 'bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-300'
                                : 'bg-gradient-to-r from-green-100 to-blue-100 border-green-300'
                        }`}>
                            <Clock className={`w-4 h-4 ${
                                timeLeft <= 60 ? 'text-red-600' : timeLeft <= 180 ? 'text-orange-600' : 'text-green-600'
                            }`} />
                            <span className={`font-mono text-lg font-semibold ${
                                timeLeft <= 60 ? 'text-red-700' : timeLeft <= 180 ? 'text-orange-700' : 'text-green-700'
                            }`}>
                                {formatTime(timeLeft)}
                            </span>
                        </div>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full transition-all duration-500 ease-out"
                            style={{ width: `${getProgressPercentage()}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Main Content with Sidebar */}
            <div className="flex">
                {/* Question Navigation Sidebar */}
                <div className="w-64 bg-white shadow-lg border-r border-gray-200 min-h-screen">
                    <div className="p-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                            <BookOpen className="w-5 h-5 text-blue-600" />
                            <span>Questions</span>
                        </h3>
                        
                        <div className="grid grid-cols-4 gap-2">
                            {questions.map((question, index) => {
                                const isAnswered = selectedAnswers[question.id];
                                const isCurrent = index === currentQuestionIndex;
                                
                                return (
                                    <button
                                        key={question.id}
                                        onClick={() => setCurrentQuestionIndex(index)}
                                        className={`w-12 h-12 rounded-lg font-semibold text-sm transition-all duration-200 transform hover:scale-105 ${
                                            isCurrent
                                                ? 'bg-blue-600 text-white shadow-lg ring-2 ring-blue-300'
                                                : isAnswered
                                                ? 'bg-green-500 text-white shadow-md hover:bg-green-600'
                                                : 'bg-red-100 text-red-600 border-2 border-red-300 hover:bg-red-200'
                                        }`}
                                    >
                                        {index + 1}
                                        {isAnswered && !isCurrent && (
                                            <CheckCircle className="w-3 h-3 ml-1 inline" />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                        
                        {/* Legend */}
                        <div className="mt-6 space-y-2 text-xs">
                            <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                                <span className="text-gray-600">Current Question</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-green-500 rounded"></div>
                                <span className="text-gray-600">Answered</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                <div className="w-4 h-4 bg-red-100 border-2 border-red-300 rounded"></div>
                                <span className="text-gray-600">Not Answered</span>
                            </div>
                        </div>
                        
                        {/* Quick Stats */}
                        <div className="mt-6 p-3 bg-gray-50 rounded-lg">
                            <div className="text-xs text-gray-600 space-y-1">
                                <div className="flex justify-between">
                                    <span>Answered:</span>
                                    <span className="font-semibold text-green-600">{Object.keys(selectedAnswers).length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Remaining:</span>
                                    <span className="font-semibold text-red-600">{questions.length - Object.keys(selectedAnswers).length}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Progress:</span>
                                    <span className="font-semibold text-blue-600">{Math.round(getProgressPercentage())}%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Quiz Content */}
                <div className="flex-1 flex flex-col">
                    {/* Educational Stats */}
                    <div className="container mx-auto px-4 py-6">
                        <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
                            <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-blue-100">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                                    <BookOpen className="w-4 h-4 text-blue-600" />
                                </div>
                                <div className="text-lg font-bold text-blue-600">{currentQuestionIndex + 1}</div>
                                <div className="text-xs text-gray-500">Current</div>
                            </div>
                            
                            <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-green-100">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                                    <Award className="w-4 h-4 text-green-600" />
                                </div>
                                <div className="text-lg font-bold text-green-600">{Object.keys(selectedAnswers).length}</div>
                                <div className="text-xs text-gray-500">Answered</div>
                            </div>
                            
                            <div className="text-center p-4 bg-white rounded-xl shadow-sm border border-purple-100">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                                    <Brain className="w-4 h-4 text-purple-600" />
                                </div>
                                <div className="text-lg font-bold text-purple-600">{questions.length - Object.keys(selectedAnswers).length}</div>
                                <div className="text-xs text-gray-500">Remaining</div>
                            </div>
                        </div>
                    </div>

                    {/* Question */}
                    <div className="flex-1 container mx-auto px-4 py-8">
                        <div className="max-w-2xl mx-auto">
                            {/* Question Card */}
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-8 transform transition-all duration-500 hover:shadow-xl">
                                <div className="flex items-start space-x-4 mb-6">
                                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                                        <span className="text-white font-bold text-lg">{currentQuestionIndex + 1}</span>
                                    </div>
                                    <div className="flex-1">
                                        <h2 className="text-xl font-semibold text-gray-900 leading-relaxed">
                                            {currentQuestion.question}
                                        </h2>
                                    </div>
                                </div>

                                {/* Options */}
                                <div className="space-y-4">
                                    {Object.entries(currentQuestion.options || {}).map(([optionKey, optionText], index) => {
                                        const isSelected = selectedAnswers[currentQuestion.id] === optionKey;
                                        
                                        return (
                                            <div
                                                key={optionKey}
                                                className="transform transition-all duration-300 hover:scale-[1.02]"
                                                style={{ animationDelay: `${index * 100}ms` }}
                                            >
                                                <button
                                                    onClick={() => handleAnswerSelect(optionKey)}
                                                    className={`w-full p-5 rounded-xl border-2 text-left transition-all duration-300 group ${
                                                        isSelected
                                                            ? 'border-blue-500 bg-gradient-to-r from-blue-50 to-indigo-50 shadow-md'
                                                            : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow-sm'
                                                    }`}
                                                >
                                                    <div className="flex items-center space-x-4">
                                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                                                            isSelected
                                                                ? 'border-blue-500 bg-blue-500 scale-110'
                                                                : 'border-gray-300 group-hover:border-blue-400'
                                                        }`}>
                                                            {isSelected && (
                                                                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                                                            )}
                                                        </div>
                                                        <div className="flex items-center space-x-3">
                                                            <span className={`font-semibold text-sm px-2 py-1 rounded-lg ${
                                                                isSelected 
                                                                    ? 'bg-blue-500 text-white' 
                                                                    : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100'
                                                            }`}>
                                                                {optionKey}
                                                            </span>
                                                            <span className={`font-medium ${
                                                                isSelected ? 'text-blue-900' : 'text-gray-700'
                                                            }`}>
                                                                {optionText}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Navigation */}
                    <div className="bg-white border-t border-gray-200 shadow-lg">
                        <div className="container mx-auto px-4 py-6">
                            <div className="max-w-2xl mx-auto">
                                <div className="flex items-center justify-between space-x-4">
                                    {/* Previous Button */}
                                    <button
                                        onClick={handlePrevious}
                                        disabled={currentQuestionIndex === 0}
                                        className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                                            currentQuestionIndex === 0
                                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 hover:shadow-md'
                                        }`}
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                        <span>Previous</span>
                                    </button>

                                    {/* Question Indicator */}
                                    <div className="flex items-center space-x-2">
                                        {questions.map((_, index) => (
                                            <div
                                                key={index}
                                                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                                    index === currentQuestionIndex
                                                        ? 'bg-blue-600 scale-125'
                                                        : selectedAnswers[questions[index].id]
                                                        ? 'bg-green-500'
                                                        : 'bg-gray-300'
                                                }`}
                                            />
                                        ))}
                                    </div>

                                    {/* Next/Submit Button */}
                                    <button
                                        onClick={handleNext}
                                        disabled={!hasAnswered}
                                        className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 transform ${
                                            hasAnswered
                                                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-lg hover:shadow-xl hover:scale-105'
                                                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                                        }`}
                                    >
                                        <span>{isLastQuestion ? 'Submit Quiz' : 'Next'}</span>
                                        {isLastQuestion ? (
                                            <Award className="w-5 h-5" />
                                        ) : (
                                            <ChevronRight className="w-5 h-5" />
                                        )}
                                    </button>
                                </div>

                                {/* Helpful Tips */}
                                <div className={`mt-4 p-4 rounded-xl border transition-all duration-300 ${
                                    timeLeft <= 60 
                                        ? 'bg-gradient-to-r from-red-50 to-red-100 border-red-200'
                                        : 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100'
                                }`}>
                                    <div className={`flex items-center space-x-2 text-sm ${
                                        timeLeft <= 60 ? 'text-red-700' : 'text-blue-700'
                                    }`}>
                                        {timeLeft <= 60 ? (
                                            <>
                                                <Clock className="w-4 h-4 animate-pulse" />
                                                <span className="font-semibold">
                                                    ⚠️ Time running out! Quiz will auto-submit in {timeLeft} seconds.
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <Brain className="w-4 h-4" />
                                                <span>
                                                    {!hasAnswered 
                                                        ? "Select an answer to continue" 
                                                        : isLastQuestion 
                                                        ? "Ready to submit? You can still go back to review your answers."
                                                        : "Great! You can move to the next question or go back to review."
                                                    }
                                                </span>
                                            </>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default QuizInterface;