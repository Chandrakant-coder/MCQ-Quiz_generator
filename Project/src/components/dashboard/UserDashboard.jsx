import React, { useState, useEffect } from 'react';
import { X, TrendingUp, Award, Clock, Target, BookOpen, Calendar, BarChart3, PieChart, Star, Activity } from 'lucide-react';

function UserDashboard({ isOpen, onClose }) {
    const [dashboardData, setDashboardData] = useState({
        totalQuizzes: 0,
        totalQuestions: 0,
        correctAnswers: 0,
        averageScore: 0,
        totalTimeSpent: 0,
        recentQuizzes: [],
        subjectPerformance: {},
        weeklyProgress: []
    });

    useEffect(() => {
        if (isOpen) {
            loadDashboardData();
        }
    }, [isOpen]);

    const loadDashboardData = () => {
        // Load data from localStorage
        const savedData = localStorage.getItem('userQuizData');
        if (savedData) {
            const data = JSON.parse(savedData);
            setDashboardData(data);
        }
    };

    const getPerformanceLevel = (percentage) => {
        if (percentage >= 90) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
        if (percentage >= 75) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
        if (percentage >= 60) return { level: 'Average', color: 'text-yellow-600', bg: 'bg-yellow-100' };
        return { level: 'Needs Improvement', color: 'text-red-600', bg: 'bg-red-100' };
    };

    const formatTime = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        if (hours > 0) return `${hours}h ${minutes}m`;
        return `${minutes}m`;
    };

    const performance = getPerformanceLevel(dashboardData.averageScore);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl">
                    <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center">
                            <BarChart3 className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold">Performance Dashboard</h2>
                            <p className="text-blue-100">Track your learning progress</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors duration-200"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-6">
                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border border-blue-200">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                    <Target className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Total Quizzes</p>
                                    <p className="text-2xl font-bold text-blue-600">{dashboardData.totalQuizzes}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl border border-green-200">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                                    <Award className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Average Score</p>
                                    <p className="text-2xl font-bold text-green-600">{dashboardData.averageScore.toFixed(1)}%</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl border border-purple-200">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                                    <BookOpen className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Questions Answered</p>
                                    <p className="text-2xl font-bold text-purple-600">{dashboardData.totalQuestions}</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border border-orange-200">
                            <div className="flex items-center space-x-3 mb-2">
                                <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                                    <Clock className="w-5 h-5 text-white" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-600">Time Spent</p>
                                    <p className="text-2xl font-bold text-orange-600">{formatTime(dashboardData.totalTimeSpent)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Performance Level */}
                    <div className={`p-6 rounded-xl border-2 mb-8 ${performance.bg} ${performance.color.replace('text-', 'border-')}`}>
                        <div className="flex items-center space-x-4">
                            <div className={`w-16 h-16 ${performance.color.replace('text-', 'bg-')} rounded-xl flex items-center justify-center`}>
                                <Star className="w-8 h-8 text-white" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900">Performance Level</h3>
                                <p className={`text-lg font-semibold ${performance.color}`}>{performance.level}</p>
                                <p className="text-gray-600">Based on your average score of {dashboardData.averageScore.toFixed(1)}%</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Performance Graph */}
                        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                                <Activity className="w-5 h-5 text-blue-600" />
                                <span>Performance Trend</span>
                            </h3>
                            
                            {dashboardData.recentQuizzes.length > 0 ? (
                                <div className="space-y-4">
                                    {/* Simple Bar Chart */}
                                    <div className="h-64 flex items-end space-x-2 border-b border-gray-200 pb-4">
                                        {dashboardData.recentQuizzes.slice(0, 10).reverse().map((quiz, index) => {
                                            const height = (quiz.score / 100) * 200; // Max height 200px
                                            return (
                                                <div key={index} className="flex-1 flex flex-col items-center">
                                                    <div className="text-xs text-gray-600 mb-2 font-medium">
                                                        {quiz.score}%
                                                    </div>
                                                    <div
                                                        className={`w-full rounded-t-lg transition-all duration-500 ${
                                                            quiz.score >= 80 ? 'bg-green-500' :
                                                            quiz.score >= 65 ? 'bg-blue-500' :
                                                            quiz.score >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                                        }`}
                                                        style={{ height: `${height}px` }}
                                                    ></div>
                                                    <div className="text-xs text-gray-500 mt-2 text-center">
                                                        <div className="font-medium">{quiz.subject.substring(0, 8)}</div>
                                                        <div>{quiz.date}</div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                    
                                    {/* Legend */}
                                    <div className="flex justify-center space-x-6 text-xs">
                                        <div className="flex items-center space-x-1">
                                            <div className="w-3 h-3 bg-green-500 rounded"></div>
                                            <span>Excellent (80%+)</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="w-3 h-3 bg-blue-500 rounded"></div>
                                            <span>Passed (65%+)</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                                            <span>Average (50%+)</span>
                                        </div>
                                        <div className="flex items-center space-x-1">
                                            <div className="w-3 h-3 bg-red-500 rounded"></div>
                                            <span>Needs Work (&lt;50%)</span>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center py-16 text-gray-500">
                                    <Activity className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                                    <p className="text-lg font-medium">No performance data yet</p>
                                    <p className="text-sm">Take a few quizzes to see your progress trend!</p>
                                </div>
                            )}
                        </div>

                        {/* Subject Performance */}
                        <div className="bg-white border border-gray-200 rounded-xl p-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                                <PieChart className="w-5 h-5 text-blue-600" />
                                <span>Subject Breakdown</span>
                            </h3>
                            
                            {Object.keys(dashboardData.subjectPerformance).length > 0 ? (
                                <div className="space-y-4">
                                    {Object.entries(dashboardData.subjectPerformance).map(([subject, data]) => (
                                        <div key={subject}>
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="font-medium text-gray-900 text-sm">{subject}</span>
                                                <span className="text-sm font-semibold text-gray-600">{data.averageScore.toFixed(1)}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-3">
                                                <div 
                                                    className={`h-3 rounded-full transition-all duration-500 ${
                                                        data.averageScore >= 80 ? 'bg-green-500' :
                                                        data.averageScore >= 65 ? 'bg-blue-500' :
                                                        data.averageScore >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                    style={{ width: `${data.averageScore}%` }}
                                                ></div>
                                            </div>
                                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                                <span>{data.quizCount} quizzes</span>
                                                <span>{data.correctAnswers}/{data.totalQuestions} correct</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8 text-gray-500">
                                    <PieChart className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                    <p>No subject data yet</p>
                                    <p className="text-sm">Take quizzes to see breakdown!</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Recent Quizzes List */}
                    <div className="mt-8 bg-white border border-gray-200 rounded-xl p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
                            <Calendar className="w-5 h-5 text-blue-600" />
                            <span>Recent Quiz History</span>
                        </h3>
                        
                        {dashboardData.recentQuizzes.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {dashboardData.recentQuizzes.slice(0, 6).map((quiz, index) => (
                                    <div key={index} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="font-semibold text-gray-900">{quiz.subject}</h4>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                quiz.score >= 80 ? 'bg-green-100 text-green-800' :
                                                quiz.score >= 65 ? 'bg-blue-100 text-blue-800' :
                                                quiz.score >= 50 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                                {quiz.score >= 65 ? 'PASSED' : 'FAILED'}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm text-gray-600">
                                            <span>{quiz.date}</span>
                                            <span className="font-semibold">{quiz.score}%</span>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1">
                                            {quiz.questions} questions
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8 text-gray-500">
                                <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                                <p>No quiz history yet</p>
                                <p className="text-sm">Start taking quizzes to build your history!</p>
                            </div>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-8 flex justify-center space-x-4">
                        <button
                            onClick={() => {
                                localStorage.removeItem('userQuizData');
                                setDashboardData({
                                    totalQuizzes: 0,
                                    totalQuestions: 0,
                                    correctAnswers: 0,
                                    averageScore: 0,
                                    totalTimeSpent: 0,
                                    recentQuizzes: [],
                                    subjectPerformance: {},
                                    weeklyProgress: []
                                });
                            }}
                            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center space-x-2"
                        >
                            <X className="w-4 h-4" />
                            <span>Clear Data</span>
                        </button>
                        
                        <button
                            onClick={onClose}
                            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                        >
                            <BookOpen className="w-4 h-4" />
                            <span>Continue Learning</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserDashboard;