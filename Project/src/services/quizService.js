import apiClient from './api';

/**
 * Uploads a file to the backend to generate MCQs.
 * @param {File} file The file object from the file input.
 * @param {number} mcqCount Number of MCQs to generate (default: 5)
 * @param {string} subject Subject area for the MCQs (default: "General")
 * @param {string} tone Complexity level (default: "Simple")
 * @returns {Promise} An Axios promise containing the backend's response.
 */
export const generateMcqsFromFile = (file, mcqCount = 5, subject = "General", tone = "Simple") => {
    // We need to use FormData to send files
    const formData = new FormData();
    formData.append('file', file);
    formData.append('mcq_count', mcqCount.toString());
    formData.append('subject', subject);
    formData.append('tone', tone);

    // Make the POST request to the correct backend endpoint
    return apiClient.post('/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
};

/**
 * Submit quiz answers for evaluation
 * @param {string} sessionId Quiz session ID from upload response
 * @param {Object} answers User answers {questionId: selectedAnswer}
 * @returns {Promise} An Axios promise containing the evaluation results
 */
export const submitQuizAnswers = (sessionId, answers) => {
    const payload = {
        session_id: sessionId,
        answers: answers
    };

    return apiClient.post('/submit', payload);
};

/**
 * Sends a chat message to the backend for an AI response.
 * @param {string} message The user's message.
 * @param {string} [documentId] Optional: An ID to maintain conversation context.
 * @returns {Promise} An Axios promise containing the backend's response.
 */
export const sendChatMessage = (message, documentId = null) => {
    const payload = {
        message: message,
        documentId: documentId,
    };

    // Make the POST request to the chat endpoint
    return apiClient.post('/chat/message', payload);
};