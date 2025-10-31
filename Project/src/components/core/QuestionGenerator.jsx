import React, { useState } from 'react'
import { Brain, Loader2, BookOpen, Zap, CheckCircle, XCircle, Eye, EyeOff, Settings, GraduationCap, Target, Hash, Send } from 'lucide-react'

function QuestionGenerator({ onGenerateQuestions, isProcessing, questions, sessionId }) {
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [showAnswers, setShowAnswers] = useState({});
    const [showExplanations, setShowExplanations] = useState({});
    const [numQuestions, setNumQuestions] = useState(5);
    const [subject, setSubject] = useState('General');
    const [difficulty, setDifficulty] = useState('Simple');
    const [showSettings, setShowSettings] = useState(true);
    const [quizResults, setQuizResults] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Debug log to check if component is rendering
    console.log('QuestionGenerator rendering with:', { questions: questions?.length, isProcessing, sessionId });
    const getDifficultyColor = (difficulty) => {
        switch (difficulty) {
            case 'easy': return 'text-green-600 bg-green-100'
            case 'medium': return 'text-yellow-600 bg-yellow-100'
            case 'hard': return 'text-red-600 bg-red-100'
            default: return 'text-gray-600 bg-gray-100'
        }
    }

    const getTypeColor = (type) => {
        switch (type) {
            case 'conceptual': return 'text-blue-600 bg-blue-100'
            case 'application': return 'text-purple-600 bg-purple-100'
            case 'analysis': return 'text-indigo-600 bg-indigo-100'
            default: return 'text-gray-600 bg-gray-100'
        }
    }

    const getTypeIcon = (type) => {
        switch (type) {
            case 'conceptual': return <BookOpen className="w-4 h-4" />
            case 'application': return <Zap className="w-4 h-4" />
            case 'analysis': return <Zap className="w-4 h-4" />
            default: return <BookOpen className="w-4 h-4" />
        }
    }

    const handleAnswerSelect = (questionId, answer) => {
        setSelectedAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const toggleShowAnswer = (questionId) => {
        setShowAnswers(prev => ({
            ...prev,
            [questionId]: !prev[questionId]
        }));
    };

    const toggleShowExplanation = (questionId) => {
        setShowExplanations(prev => ({
            ...prev,
            [questionId]: !prev[questionId]
        }));
    };

    const isCorrect = (question) => {
        return selectedAnswers[question.id] === question.correctAnswer;
    };

    const handleSubmitQuiz = async () => {
        alert('Quiz submission feature will be available soon!');
        console.log('Selected answers:', selectedAnswers);
    };

    const getAnsweredCount = () => {
        return Object.keys(selectedAnswers).length;
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
            <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Practice Questions</h2>
                <p className="text-gray-600">Generate questions based on your study material</p>
            </div>

            {!questions.length && !isProcessing && (
                <div className="text-center py-6">
                    <Brain className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 mb-4">
                        Click the button below to generate practice questions
                    </p>

                    {/* Settings Panel */}
                    <div className="mb-6">
                        <button
                            onClick={() => setShowSettings(!showSettings)}
                            className="flex items-center space-x-2 text-sm text-blue-600 hover:text-blue-800 mx-auto transition-colors duration-200 mb-3"
                        >
                            <Settings className="w-4 h-4" />
                            <span>{showSettings ? 'Hide Settings' : 'Show Settings'}</span>
                        </button>

                        {showSettings && (
                            <div className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl space-y-5 shadow-sm">
                                {/* Subject Input */}
                                <div>
                                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                                        <GraduationCap className="w-4 h-4 text-blue-600" />
                                        <span>Subject Name</span>
                                    </label>
                                    <div className="space-y-2">
                                        <input
                                            type="text"
                                            value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                            placeholder="Enter subject name or select from below"
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                                        />
                                        <div className="flex flex-wrap gap-1">
                                            {['Computer Science', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Economics', 'Literature'].map((subj) => (
                                                <button
                                                    key={subj}
                                                    onClick={() => setSubject(subj)}
                                                    className="px-2 py-1 text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 rounded transition-colors duration-200"
                                                >
                                                    {subj}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Difficulty Level */}
                                <div>
                                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                                        <Target className="w-4 h-4 text-blue-600" />
                                        <span>Difficulty Level</span>
                                    </label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['Simple', 'Medium', 'Hard'].map((level) => (
                                            <button
                                                key={level}
                                                onClick={() => setDifficulty(level)}
                                                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                                                    difficulty === level
                                                        ? 'bg-blue-600 text-white'
                                                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                                                }`}
                                            >
                                                {level}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Number of Questions */}
                                <div>
                                    <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 mb-3">
                                        <Hash className="w-4 h-4 text-blue-600" />
                                        <span>Number of Questions: {numQuestions}</span>
                                    </label>
                                    <input
                                        type="range"
                                        min="3"
                                        max="20"
                                        value={numQuestions}
                                        onChange={(e) => setNumQuestions(parseInt(e.target.value))}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                                        <span>3</span>
                                        <span>20</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="space-y-3">
                        <button
                            onClick={() => onGenerateQuestions(numQuestions, subject, difficulty)}
                            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full"
                        >
                            Generate {numQuestions} Questions
                        </button>
                        
                        {/* Quick Settings Display */}
                        <div className="flex items-center justify-center space-x-4 text-xs text-gray-600 bg-white px-4 py-2 rounded-lg border border-gray-200">
                            <div className="flex items-center space-x-1">
                                <GraduationCap className="w-3 h-3" />
                                <span>{subject}</span>
                            </div>
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            <div className="flex items-center space-x-1">
                                <Target className="w-3 h-3" />
                                <span>{difficulty}</span>
                            </div>
                            <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                            <div className="flex items-center space-x-1">
                                <Hash className="w-3 h-3" />
                                <span>{numQuestions} Questions</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {isProcessing && (
                <div className="text-center py-8">
                    <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto mb-4" />
                    <p className="text-blue-600 font-medium">Generating questions...</p>
                    <p className="text-sm text-gray-500 mt-2">
                        This may take a few moments
                    </p>
                </div>
            )}

            {questions.length > 0 && !isProcessing && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900">
                            Generated Questions ({questions.length})
                        </h3>
                        <button
                            onClick={() => onGenerateQuestions(numQuestions, subject, difficulty)}
                            className="bg-white hover:bg-gray-50 text-gray-700 font-medium py-2 px-4 rounded-lg border border-gray-300 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-sm"
                        >
                            Generate {numQuestions} More
                        </button>
                    </div>

                    {/* Submit Quiz Section */}
                    <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-700">
                                    Progress: {getAnsweredCount()}/{questions.length} questions answered
                                </p>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                    <div 
                                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${(getAnsweredCount() / questions.length) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                            <button
                                onClick={handleSubmitQuiz}
                                disabled={isSubmitting || getAnsweredCount() === 0}
                                className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                            >
                                {isSubmitting ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <Send className="w-4 h-4" />
                                )}
                                <span>{isSubmitting ? 'Submitting...' : 'Submit Quiz'}</span>
                            </button>
                        </div>
                    </div>



                    <div className="space-y-4">
                        {questions.map((question) => (
                            <div
                                key={question.id}
                                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors duration-200"
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-sm font-medium mt-1">
                                        {question.id}
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-900 mb-4 font-medium">{question.question}</p>

                                        {/* MCQ Options */}
                                        <div className="space-y-2 mb-4">
                                            {Object.entries(question.options || {}).map(([option, text]) => {
                                                const isSelected = selectedAnswers[question.id] === option;
                                                const isCorrectOption = option === question.correctAnswer;
                                                const showAnswer = showAnswers[question.id];

                                                let optionClass = "p-3 border rounded-lg cursor-pointer transition-colors duration-200 ";

                                                if (isSelected && !showAnswer) {
                                                    optionClass += "border-blue-500 bg-blue-50";
                                                } else if (showAnswer && isCorrectOption) {
                                                    optionClass += "border-green-500 bg-green-50";
                                                } else if (showAnswer && isSelected && !isCorrectOption) {
                                                    optionClass += "border-red-500 bg-red-50";
                                                } else {
                                                    optionClass += "border-gray-200 hover:border-gray-300";
                                                }

                                                return (
                                                    <div
                                                        key={option}
                                                        className={optionClass}
                                                        onClick={() => handleAnswerSelect(question.id, option)}
                                                    >
                                                        <div className="flex items-center space-x-3">
                                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected && !showAnswer ? 'border-blue-500 bg-blue-500' :
                                                                showAnswer && isCorrectOption ? 'border-green-500 bg-green-500' :
                                                                    showAnswer && isSelected && !isCorrectOption ? 'border-red-500 bg-red-500' :
                                                                        'border-gray-300'
                                                                }`}>
                                                                {isSelected && !showAnswer && <div className="w-2 h-2 bg-white rounded-full"></div>}
                                                                {showAnswer && isCorrectOption && <CheckCircle className="w-3 h-3 text-white" />}
                                                                {showAnswer && isSelected && !isCorrectOption && <XCircle className="w-3 h-3 text-white" />}
                                                            </div>
                                                            <span className="font-medium text-gray-700">{option}.</span>
                                                            <span className="text-gray-700">{text}</span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        {/* Question Metadata */}
                                        <div className="flex items-center justify-between mb-3">
                                            <div className="flex items-center space-x-3">
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium flex items-center space-x-1 ${getTypeColor(question.type)}`}>
                                                    {getTypeIcon(question.type)}
                                                    <span className="capitalize">{question.type}</span>
                                                </span>

                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(question.difficulty)}`}>
                                                    {question.difficulty}
                                                </span>
                                            </div>

                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => toggleShowAnswer(question.id)}
                                                    className="flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-800 transition-colors duration-200"
                                                >
                                                    {showAnswers[question.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                                    <span>{showAnswers[question.id] ? 'Hide Answer' : 'Show Answer'}</span>
                                                </button>
                                            </div>
                                        </div>

                                        {/* Answer and Explanation */}
                                        {showAnswers[question.id] && (
                                            <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                                <div className="flex items-center space-x-2 mb-2">
                                                    <CheckCircle className="w-4 h-4 text-green-600" />
                                                    <span className="text-sm font-medium text-green-800">
                                                        Correct Answer: {question.correctAnswer}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() => toggleShowExplanation(question.id)}
                                                    className="text-xs text-blue-600 hover:text-blue-800 transition-colors duration-200"
                                                >
                                                    {showExplanations[question.id] ? 'Hide' : 'Show'} Explanation
                                                </button>
                                                {showExplanations[question.id] && (
                                                    <p className="mt-2 text-sm text-blue-700">
                                                        {question.explanation}
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h4 className="font-medium text-blue-900 mb-2">Study Tips:</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Review the concepts before attempting questions</li>
                            <li>• Try to answer without looking at your notes first</li>
                            <li>• Use these questions to identify weak areas</li>
                            <li>• Discuss difficult questions with your study group</li>
                        </ul>
                    </div>
                </div>
            )}
        </div>
    )
}

export default QuestionGenerator
