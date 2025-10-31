import React, { useState } from 'react';
import { Upload, FileText, Check, X, Loader2, BookOpen, Target, Hash, Sparkles } from 'lucide-react';
import Header from '../layout/Header';

function QuizCreator({ onFileUpload, isProcessing }) {
    const [dragActive, setDragActive] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isUploading, setIsUploading] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [subject, setSubject] = useState('');
    const [numQuestions, setNumQuestions] = useState(5);
    const [difficulty, setDifficulty] = useState('Simple');

    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };

    const handleFileSelect = (file) => {
        if (file && file.type === 'application/pdf') {
            setUploadedFile(file);
            simulateUpload(file);
        } else {
            alert('Please select a PDF file');
        }
    };

    const simulateUpload = (file) => {
        setIsUploading(true);
        setUploadProgress(0);
        
        const interval = setInterval(() => {
            setUploadProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setIsUploading(false);
                    setIsComplete(true);
                    return 100;
                }
                return prev + 10;
            });
        }, 200);
    };

    const handleGenerateQuestions = () => {
        if (uploadedFile && subject.trim()) {
            setIsGenerating(true);
            onFileUpload(uploadedFile, numQuestions, subject.trim(), difficulty);
        } else {
            alert('Please upload a file and enter a subject name');
        }
    };

    const removeFile = () => {
        setUploadedFile(null);
        setUploadProgress(0);
        setIsUploading(false);
        setIsComplete(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
            {/* Header */}
            <Header />
            
            {/* Page Title */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="container mx-auto px-4 py-6">
                    <div className="text-center">
                        <div className="flex items-center justify-center space-x-3 mb-2">
                            <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold text-gray-900">Create Your Quiz</h1>
                        </div>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Upload your study material and let AI generate personalized quiz questions to test your knowledge
                        </p>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-4xl">
                {/* Upload Area */}
                {!uploadedFile && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        {/* Upload Section */}
                        <div
                            className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 transform hover:scale-105 ${
                                dragActive
                                    ? 'border-blue-400 bg-blue-50 shadow-lg'
                                    : 'border-blue-300 bg-white shadow-md'
                            }`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                        >
                            <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Upload className="w-10 h-10 text-blue-600" />
                            </div>
                            
                            <h2 className="text-2xl font-bold text-gray-900 mb-3">
                                Upload Your Study Material
                            </h2>
                            
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Drag & drop your PDF file here or click to browse. 
                                Our AI will analyze your content and create personalized quiz questions.
                            </p>
                            
                            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500 mb-6">
                                <div className="flex items-center space-x-1">
                                    <FileText className="w-4 h-4" />
                                    <span>PDF files</span>
                                </div>
                                <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                                <span>Up to 10MB</span>
                            </div>
                            
                            <input
                                type="file"
                                accept=".pdf"
                                onChange={(e) => e.target.files[0] && handleFileSelect(e.target.files[0])}
                                className="hidden"
                                id="file-upload"
                            />
                            
                            <label
                                htmlFor="file-upload"
                                className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 cursor-pointer transform hover:scale-105 shadow-lg"
                            >
                                <Upload className="w-5 h-5" />
                                <span>Choose File</span>
                            </label>
                        </div>

                        {/* Features Section */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">What You'll Get:</h3>
                            
                            <div className="space-y-4">
                                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <BookOpen className="w-5 h-5 text-blue-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Smart Questions</h4>
                                        <p className="text-gray-600 text-sm">AI-generated questions based on your study material</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Target className="w-5 h-5 text-green-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Adaptive Difficulty</h4>
                                        <p className="text-gray-600 text-sm">Choose from Simple, Medium, or Hard difficulty levels</p>
                                    </div>
                                </div>
                                
                                <div className="flex items-start space-x-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
                                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Hash className="w-5 h-5 text-purple-600" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-1">Customizable</h4>
                                        <p className="text-gray-600 text-sm">Set the number of questions and subject area</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Upload Progress */}
                {uploadedFile && isUploading && (
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                                <FileText className="w-5 h-5 text-red-600" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between mb-1">
                                    <p className="font-medium text-gray-900 truncate">
                                        {uploadedFile.name}
                                    </p>
                                    <span className="text-sm font-medium text-gray-600">
                                        {uploadProgress}%
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mb-2">Uploading...</p>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                    <div
                                        className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                        style={{ width: `${uploadProgress}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Upload Complete */}
                {uploadedFile && isComplete && !isGenerating && (
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Check className="w-5 h-5 text-green-600" />
                            </div>
                            <div className="flex-1">
                                <p className="font-medium text-gray-900 truncate">
                                    {uploadedFile.name}
                                </p>
                                <p className="text-sm text-green-600">Upload complete</p>
                            </div>
                            <button
                                onClick={removeFile}
                                className="p-1 hover:bg-gray-100 rounded-full"
                            >
                                <X className="w-4 h-4 text-gray-400" />
                            </button>
                        </div>
                    </div>
                )}

                {/* Generating Questions */}
                {isGenerating && (
                    <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 mb-6">
                        <div className="w-16 h-16 mx-auto mb-4">
                            <Loader2 className="w-16 h-16 text-purple-600 animate-spin" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Generating your questions...
                        </h3>
                        <p className="text-gray-600">
                            This may take a moment.
                        </p>
                    </div>
                )}

                {/* Quiz Settings */}
                {uploadedFile && isComplete && !isGenerating && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                    <Target className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900">Quiz Settings</h3>
                            </div>
                            
                            {/* Subject Input */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Subject Name *
                                </label>
                                <input
                                    type="text"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                    placeholder="e.g., Physics, Mathematics, Computer Science"
                                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                                />
                            </div>

                            {/* Number of Questions */}
                            <div className="mb-4">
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

                            {/* Difficulty Level */}
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-700 mb-3">
                                    Difficulty Level
                                </label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Simple', 'Medium', 'Hard'].map((level) => (
                                        <button
                                            key={level}
                                            onClick={() => setDifficulty(level)}
                                            className={`px-3 py-2 text-sm font-medium rounded-xl transition-colors duration-200 ${
                                                difficulty === level
                                                    ? 'bg-purple-600 text-white'
                                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Preview Section */}
                        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                            <h4 className="text-lg font-semibold text-gray-900 mb-4">Quiz Preview</h4>
                            
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span className="text-gray-600">Subject:</span>
                                    <span className="font-medium text-gray-900">{subject || 'Not set'}</span>
                                </div>
                                
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span className="text-gray-600">Questions:</span>
                                    <span className="font-medium text-gray-900">{numQuestions}</span>
                                </div>
                                
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span className="text-gray-600">Difficulty:</span>
                                    <span className={`font-medium px-2 py-1 rounded-lg text-sm ${
                                        difficulty === 'Simple' ? 'bg-green-100 text-green-700' :
                                        difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                    }`}>
                                        {difficulty}
                                    </span>
                                </div>
                                
                                <div className="flex items-center justify-between p-3 bg-white rounded-lg">
                                    <span className="text-gray-600">Estimated Time:</span>
                                    <span className="font-medium text-gray-900">{numQuestions} minute{numQuestions !== 1 ? 's' : ''}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Generate Button */}
                {uploadedFile && isComplete && !isGenerating && (
                    <div className="text-center mt-8">
                        <button
                            onClick={handleGenerateQuestions}
                            disabled={!subject.trim()}
                            className={`inline-flex items-center space-x-3 px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform ${
                                subject.trim()
                                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 shadow-xl hover:shadow-2xl hover:scale-105'
                                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            }`}
                        >
                            <Sparkles className="w-6 h-6" />
                            <span>Generate {numQuestions} Questions</span>
                            <Sparkles className="w-6 h-6" />
                        </button>
                        
                        {!subject.trim() && (
                            <p className="text-red-500 text-sm mt-2">Please enter a subject name to continue</p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default QuizCreator;