import React, { useState } from 'react';

function QuestionGeneratorSimple({ onGenerateQuestions, isProcessing, questions, sessionId }) {
    const [numQuestions, setNumQuestions] = useState(5);
    const [subject, setSubject] = useState('General');
    const [difficulty, setDifficulty] = useState('Simple');

    console.log('QuestionGeneratorSimple rendering:', { questions: questions?.length, isProcessing });

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
            <div className="text-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 mb-2">Practice Questions</h2>
                <p className="text-gray-600">Generate questions based on your study material</p>
            </div>

            {!questions.length && !isProcessing && (
                <div className="text-center py-6">
                    <div className="mb-4 p-4 bg-gray-50 border border-gray-200 rounded-lg space-y-4">
                        {/* Subject Input */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Subject Name
                            </label>
                            <input
                                type="text"
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                placeholder="Enter subject name"
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                            />
                        </div>

                        {/* Difficulty Level */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Difficulty Level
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Number of Questions: {numQuestions}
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

                    <button
                        onClick={() => onGenerateQuestions(numQuestions, subject, difficulty)}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 w-full"
                    >
                        Generate {numQuestions} Questions
                    </button>
                </div>
            )}

            {isProcessing && (
                <div className="text-center py-8">
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-blue-600 font-medium">Generating questions...</p>
                    <p className="text-sm text-gray-500 mt-2">This may take a few moments</p>
                </div>
            )}

            {questions.length > 0 && !isProcessing && (
                <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                        Generated Questions ({questions.length})
                    </h3>
                    
                    <div className="space-y-4">
                        {questions.map((question, index) => (
                            <div key={question.id || index} className="p-4 border border-gray-200 rounded-lg">
                                <p className="text-gray-900 mb-4 font-medium">{question.question}</p>
                                
                                <div className="space-y-2">
                                    {Object.entries(question.options || {}).map(([option, text]) => (
                                        <div key={option} className="p-3 border rounded-lg border-gray-200">
                                            <span className="font-medium text-gray-700">{option}.</span>
                                            <span className="text-gray-700 ml-2">{text}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                <div className="mt-3 text-sm text-green-600">
                                    Correct Answer: {question.correctAnswer}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default QuestionGeneratorSimple;