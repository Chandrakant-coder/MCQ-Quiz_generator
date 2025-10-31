/**
 * Frontend Integration Examples for MCQGen API
 * 
 * This file contains example code for integrating the FastAPI backend
 * with your React frontend using Axios and Fetch API.
 */

import axios from 'axios';

// Base URL for your FastAPI backend
const API_BASE_URL = 'http://localhost:8000';

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 30000, // 30 seconds timeout for file uploads
    headers: {
        'Content-Type': 'multipart/form-data',
    },
});

/**
 * Upload PDF and generate MCQs
 * 
 * @param {File} pdfFile - The PDF file to upload
 * @param {number} mcqCount - Number of MCQs to generate (3-20)
 * @param {string} subject - Subject area for MCQs
 * @param {string} tone - Complexity level (Simple, Medium, Hard)
 * @returns {Promise} API response with generated MCQs
 */
export const uploadPDFAndGenerateMCQs = async (pdfFile, mcqCount = 5, subject = 'General', tone = 'Simple') => {
    try {
        const formData = new FormData();
        formData.append('file', pdfFile);
        formData.append('mcq_count', mcqCount.toString());
        formData.append('subject', subject);
        formData.append('tone', tone);

        const response = await apiClient.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
            // Progress tracking for file upload
            onUploadProgress: (progressEvent) => {
                const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
                console.log(`Upload Progress: ${percentCompleted}%`);
            },
        });

        return response.data;
    } catch (error) {
        console.error('Error uploading PDF:', error);
        throw error;
    }
};

/**
 * Submit quiz answers for evaluation
 * 
 * @param {string} sessionId - Quiz session ID from upload response
 * @param {Object} answers - User answers {questionId: selectedAnswer}
 * @returns {Promise} API response with score and detailed results
 */
export const submitQuizAnswers = async (sessionId, answers) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/submit`, {
            session_id: sessionId,
            answers: answers,
        });

        return response.data;
    } catch (error) {
        console.error('Error submitting quiz:', error);
        throw error;
    }
};

/**
 * Get session information
 * 
 * @param {string} sessionId - Quiz session ID
 * @returns {Promise} Session information
 */
export const getSessionInfo = async (sessionId) => {
    try {
        const response = await axios.get(`${API_BASE_URL}/session/${sessionId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching session info:', error);
        throw error;
    }
};

/**
 * Delete a quiz session
 * 
 * @param {string} sessionId - Quiz session ID to delete
 * @returns {Promise} Deletion confirmation
 */
export const deleteSession = async (sessionId) => {
    try {
        const response = await axios.delete(`${API_BASE_URL}/session/${sessionId}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting session:', error);
        throw error;
    }
};

/**
 * Check API health status
 * 
 * @returns {Promise} Health check response
 */
export const checkAPIHealth = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/health`);
        return response.data;
    } catch (error) {
        console.error('Error checking API health:', error);
        throw error;
    }
};

// ============================================================================
// REACT COMPONENT EXAMPLES
// ============================================================================

/**
 * Example React Component for PDF Upload and MCQ Generation
 */
import React, { useState } from 'react';

const MCQGenerator = () => {
    const [file, setFile] = useState(null);
    const [mcqCount, setMcqCount] = useState(5);
    const [subject, setSubject] = useState('General');
    const [tone, setTone] = useState('Simple');
    const [questions, setQuestions] = useState([]);
    const [sessionId, setSessionId] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleFileUpload = async () => {
        if (!file) {
            setError('Please select a PDF file');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await uploadPDFAndGenerateMCQs(file, mcqCount, subject, tone);
            setQuestions(response.questions);
            setSessionId(response.session_id);
        } catch (err) {
            setError(err.response?.data?.detail || 'Failed to generate MCQs');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="mcq-generator">
            <h2>MCQ Generator</h2>

            {/* File Upload Form */}
            <div className="upload-form">
                <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <input
                    type="number"
                    min="3"
                    max="20"
                    value={mcqCount}
                    onChange={(e) => setMcqCount(parseInt(e.target.value))}
                    placeholder="Number of MCQs"
                />

                <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Subject"
                />

                <select value={tone} onChange={(e) => setTone(e.target.value)}>
                    <option value="Simple">Simple</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>

                <button onClick={handleFileUpload} disabled={loading}>
                    {loading ? 'Generating...' : 'Generate MCQs'}
                </button>
            </div>

            {/* Error Display */}
            {error && <div className="error">{error}</div>}

            {/* Questions Display */}
            {questions.length > 0 && (
                <QuizComponent questions={questions} sessionId={sessionId} />
            )}
        </div>
    );
};

/**
 * Example React Component for Quiz Taking
 */
const QuizComponent = ({ questions, sessionId }) => {
    const [userAnswers, setUserAnswers] = useState({});
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleAnswerSelect = (questionId, answer) => {
        setUserAnswers(prev => ({
            ...prev,
            [questionId]: answer
        }));
    };

    const handleSubmitQuiz = async () => {
        setLoading(true);

        try {
            const response = await submitQuizAnswers(sessionId, userAnswers);
            setResults(response);
        } catch (error) {
            console.error('Error submitting quiz:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="quiz-component">
            <h3>Quiz Questions</h3>

            {questions.map((question) => (
                <div key={question.id} className="question-card">
                    <h4>{question.question}</h4>

                    {question.options.map((option, index) => (
                        <label key={index} className="option-label">
                            <input
                                type="radio"
                                name={`question-${question.id}`}
                                value={option}
                                onChange={() => handleAnswerSelect(question.id, option)}
                                checked={userAnswers[question.id] === option}
                            />
                            {option}
                        </label>
                    ))}
                </div>
            ))}

            <button
                onClick={handleSubmitQuiz}
                disabled={loading || Object.keys(userAnswers).length !== questions.length}
            >
                {loading ? 'Submitting...' : 'Submit Quiz'}
            </button>

            {/* Results Display */}
            {results && (
                <div className="results">
                    <h3>Quiz Results</h3>
                    <p>Score: {results.score}/{results.total_questions} ({results.percentage}%)</p>

                    {results.detailed_results.map((result) => (
                        <div key={result.question_id} className={`result-item ${result.is_correct ? 'correct' : 'incorrect'}`}>
                            <p><strong>Q:</strong> {result.question}</p>
                            <p><strong>Your Answer:</strong> {result.user_answer}</p>
                            <p><strong>Correct Answer:</strong> {result.correct_answer}</p>
                            <p><strong>Status:</strong> {result.is_correct ? '✓ Correct' : '✗ Incorrect'}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

// ============================================================================
// VANILLA JAVASCRIPT / FETCH API EXAMPLES
// ============================================================================

/**
 * Upload PDF using Fetch API (alternative to Axios)
 */
async function uploadPDFWithFetch(pdfFile, mcqCount = 5, subject = 'General', tone = 'Simple') {
    const formData = new FormData();
    formData.append('file', pdfFile);
    formData.append('mcq_count', mcqCount.toString());
    formData.append('subject', subject);
    formData.append('tone', tone);

    try {
        const response = await fetch(`${API_BASE_URL}/upload`, {
            method: 'POST',
            body: formData,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error uploading PDF with fetch:', error);
        throw error;
    }
}

/**
 * Submit quiz using Fetch API
 */
async function submitQuizWithFetch(sessionId, answers) {
    try {
        const response = await fetch(`${API_BASE_URL}/submit`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                session_id: sessionId,
                answers: answers,
            }),
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error submitting quiz with fetch:', error);
        throw error;
    }
}

// ============================================================================
// ERROR HANDLING UTILITIES
// ============================================================================

/**
 * Handle API errors consistently
 */
export const handleAPIError = (error) => {
    if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const message = error.response.data?.detail || 'An error occurred';

        switch (status) {
            case 400:
                return `Bad Request: ${message}`;
            case 404:
                return 'Session not found or expired';
            case 500:
                return `Server Error: ${message}`;
            default:
                return `Error ${status}: ${message}`;
        }
    } else if (error.request) {
        // Network error
        return 'Network error. Please check your connection.';
    } else {
        // Other error
        return error.message || 'An unexpected error occurred';
    }
};

export default {
    uploadPDFAndGenerateMCQs,
    submitQuizAnswers,
    getSessionInfo,
    deleteSession,
    checkAPIHealth,
    handleAPIError,
};