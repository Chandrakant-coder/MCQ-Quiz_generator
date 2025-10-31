/**
 * Performance Service - Manages user quiz performance data
 */

const STORAGE_KEY = 'userQuizData';

// Initialize default data structure
const defaultData = {
    totalQuizzes: 0,
    totalQuestions: 0,
    correctAnswers: 0,
    averageScore: 0,
    totalTimeSpent: 0,
    recentQuizzes: [],
    subjectPerformance: {},
    weeklyProgress: []
};

/**
 * Get user performance data from localStorage
 */
export const getPerformanceData = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : defaultData;
    } catch (error) {
        console.error('Error loading performance data:', error);
        return defaultData;
    }
};

/**
 * Save user performance data to localStorage
 */
export const savePerformanceData = (data) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
        console.error('Error saving performance data:', error);
    }
};

/**
 * Record a completed quiz
 */
export const recordQuizResult = (quizData) => {
    const {
        subject,
        totalQuestions,
        correctAnswers,
        score,
        timeSpent,
        questions,
        isPassed = true,
        isRetest = false
    } = quizData;

    const currentData = getPerformanceData();

    // Update totals
    currentData.totalQuizzes += 1;
    currentData.totalQuestions += totalQuestions;
    currentData.correctAnswers += correctAnswers;
    currentData.totalTimeSpent += timeSpent;

    // Calculate new average score
    currentData.averageScore = (currentData.correctAnswers / currentData.totalQuestions) * 100;

    // Add to recent quizzes (keep last 10)
    const newQuiz = {
        subject,
        score,
        questions: totalQuestions,
        date: new Date().toLocaleDateString(),
        timestamp: Date.now(),
        isPassed,
        isRetest
    };

    currentData.recentQuizzes.unshift(newQuiz);
    if (currentData.recentQuizzes.length > 10) {
        currentData.recentQuizzes = currentData.recentQuizzes.slice(0, 10);
    }

    // Update subject performance
    if (!currentData.subjectPerformance[subject]) {
        currentData.subjectPerformance[subject] = {
            quizCount: 0,
            totalQuestions: 0,
            correctAnswers: 0,
            averageScore: 0
        };
    }

    const subjectData = currentData.subjectPerformance[subject];
    subjectData.quizCount += 1;
    subjectData.totalQuestions += totalQuestions;
    subjectData.correctAnswers += correctAnswers;
    subjectData.averageScore = (subjectData.correctAnswers / subjectData.totalQuestions) * 100;

    // Update weekly progress
    const today = new Date().toISOString().split('T')[0];
    const existingDay = currentData.weeklyProgress.find(day => day.date === today);

    if (existingDay) {
        existingDay.quizzes += 1;
        existingDay.questions += totalQuestions;
        existingDay.correctAnswers += correctAnswers;
    } else {
        currentData.weeklyProgress.push({
            date: today,
            quizzes: 1,
            questions: totalQuestions,
            correctAnswers: correctAnswers
        });
    }

    // Keep only last 7 days
    currentData.weeklyProgress = currentData.weeklyProgress
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 7);

    savePerformanceData(currentData);
    return currentData;
};

/**
 * Get performance statistics
 */
export const getPerformanceStats = () => {
    const data = getPerformanceData();

    return {
        totalQuizzes: data.totalQuizzes,
        averageScore: data.averageScore,
        totalTimeSpent: data.totalTimeSpent,
        strongestSubject: getStrongestSubject(data.subjectPerformance),
        weakestSubject: getWeakestSubject(data.subjectPerformance),
        recentTrend: getRecentTrend(data.recentQuizzes)
    };
};

/**
 * Get strongest subject
 */
const getStrongestSubject = (subjectPerformance) => {
    const subjects = Object.entries(subjectPerformance);
    if (subjects.length === 0) return null;

    return subjects.reduce((best, [subject, data]) => {
        return data.averageScore > (best?.data?.averageScore || 0)
            ? { subject, data }
            : best;
    }, null);
};

/**
 * Get weakest subject
 */
const getWeakestSubject = (subjectPerformance) => {
    const subjects = Object.entries(subjectPerformance);
    if (subjects.length === 0) return null;

    return subjects.reduce((worst, [subject, data]) => {
        return data.averageScore < (worst?.data?.averageScore || 100)
            ? { subject, data }
            : worst;
    }, null);
};

/**
 * Get recent performance trend
 */
const getRecentTrend = (recentQuizzes) => {
    if (recentQuizzes.length < 2) return 'neutral';

    const recent = recentQuizzes.slice(0, 3);
    const older = recentQuizzes.slice(3, 6);

    const recentAvg = recent.reduce((sum, quiz) => sum + quiz.score, 0) / recent.length;
    const olderAvg = older.length > 0
        ? older.reduce((sum, quiz) => sum + quiz.score, 0) / older.length
        : recentAvg;

    if (recentAvg > olderAvg + 5) return 'improving';
    if (recentAvg < olderAvg - 5) return 'declining';
    return 'stable';
};

/**
 * Clear all performance data
 */
export const clearPerformanceData = () => {
    localStorage.removeItem(STORAGE_KEY);
};

/**
 * Export performance data
 */
export const exportPerformanceData = () => {
    const data = getPerformanceData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `quiz-performance-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
};