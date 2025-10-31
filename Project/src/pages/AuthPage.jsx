import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Brain } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';

// Simple Google Icon SVG component
const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-3" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.519-3.487-11.187-8.264l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
);


// Data for the motivational quotes
const studyQuotes = [
    {
        quote: "The beautiful thing about learning is that nobody can take it away from you.",
        author: "B.B. King"
    },
    {
        quote: "Success is the sum of small efforts, repeated day in and day out.",
        author: "Robert Collier"
    },
    {
        quote: "The expert in anything was once a beginner.",
        author: "Helen Hayes"
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        quote: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson"
    }
];

const AuthPage = () => {
    const navigate = useNavigate();
    const { signIn, signUp, signInWithGoogle, error, clearError } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [currentQuote, setCurrentQuote] = useState({ quote: '', author: '' });
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    // Pick a random quote when the component loads
    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * studyQuotes.length);
        setCurrentQuote(studyQuotes[randomIndex]);
    }, []);

    useEffect(() => {
        if (error) {
            // Auto clear error after a short delay
            const t = setTimeout(() => clearError(), 4000);
            return () => clearTimeout(t);
        }
    }, [error, clearError]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Basic validation
        if (isLogin) {
            if (!formData.email || !formData.password) {
                alert('Please fill in all required fields');
                return;
            }
        } else {
            if (!formData.firstName || !formData.lastName || !formData.email || !formData.password || !formData.confirmPassword) {
                alert('Please fill in all required fields');
                return;
            }
            if (formData.password !== formData.confirmPassword) {
                alert('Passwords do not match');
                return;
            }
        }

        try {
            if (isLogin) {
                await signIn(formData.email, formData.password);
            } else {
                await signUp(formData.email, formData.password);
            }
            navigate('/app');
        } catch (_) {
            // error is handled by hook
        }
    };

    const handleGoogle = async () => {
        try {
            await signInWithGoogle();
            navigate('/app');
        } catch (_) {
            // error is handled by hook
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const toggleAuthMode = () => {
        setIsLogin(!isLogin);
        setFormData({
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            confirmPassword: ''
        });
        clearError();
    };

    return (
        <div className="min-h-screen flex font-sans bg-white">
            {/* Left Column: Branding and Quote */}
            <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-gray-900 via-indigo-900 to-blue-900 text-white p-12 flex-col justify-center items-center relative rounded-r-[80px]">
                <div className="w-full max-w-md bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20 text-center z-10">
                    <div className="flex items-center justify-center space-x-3 mb-6">
                        <div className="flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-xl">
                            <Brain className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold">ExamPrep AI</h1>
                    </div>
                    <h2 className="text-2xl font-semibold mb-4">Your Journey to Success Begins Here.</h2>
                    <p className="text-indigo-200 text-lg">"{currentQuote.quote}"</p>
                    <p className="mt-4 text-md font-semibold text-white">- {currentQuote.author}</p>
                </div>
            </div>

            {/* Right Column: Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
                <div className="max-w-md w-full">
                    <div>
                        <h2 className="text-4xl font-bold text-gray-900 mb-4 text-center">
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </h2>
                    </div>

                    {/* Error Banner */}
                    {error && (
                        <div className="mb-4 p-3 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
                            {error}
                        </div>
                    )}

                    {/* Login Form */}
                    {isLogin && (
                        <form className="space-y-6 mt-8" onSubmit={handleSubmit}>
                            <button type="button" onClick={handleGoogle} className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
                                <GoogleIcon />
                                Continue with Google
                            </button>

                            <div className="flex items-center">
                                <hr className="w-full border-gray-300" />
                                <p className="px-3 text-gray-500 text-sm">Or</p>
                                <hr className="w-full border-gray-300" />
                            </div>

                            <div>
                                <input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Email Address" />
                            </div>
                            <div className="relative">
                                <input id="password" name="password" type={showPassword ? 'text' : 'password'} required value={formData.password} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Enter Password" />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center">
                                    <input id="remember-me" name="remember-me" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                                    <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-900">Remember me</label>
                                </div>
                                <div className="text-sm">
                                    <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">Forgot Password?</a>
                                </div>
                            </div>
                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105">
                                    Sign In
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Sign Up Form */}
                    {!isLogin && (
                        <form className="space-y-5 mt-8" onSubmit={handleSubmit}>
                            <button type="button" onClick={handleGoogle} className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">
                                <GoogleIcon />
                                Continue with Google
                            </button>

                            <div className="flex items-center">
                                <hr className="w-full border-gray-300" />
                                <p className="px-3 text-gray-500 text-sm">Or</p>
                                <hr className="w-full border-gray-300" />
                            </div>

                            <div className="flex space-x-4">
                                <div className="w-1/2">
                                    <input id="firstName" name="firstName" type="text" required value={formData.firstName} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="First Name" />
                                </div>
                                <div className="w-1/2">
                                    <input id="lastName" name="lastName" type="text" required value={formData.lastName} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Last Name" />
                                </div>
                            </div>

                            <div>
                                <input id="email" name="email" type="email" required value={formData.email} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Email Address" />
                            </div>

                            <div className="flex space-x-4">
                                <div className="w-1/2">
                                    <div className="relative">
                                        <input id="password" name="password" type={showPassword ? 'text' : 'password'} required value={formData.password} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Create Password" />
                                        <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                            {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                </div>
                                <div className="w-1/2">
                                    <div className="relative">
                                        <input id="confirmPassword" name="confirmPassword" type={showConfirmPassword ? 'text' : 'password'} required value={formData.confirmPassword} onChange={handleInputChange} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" placeholder="Confirm Password" />
                                        <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                            {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center">
                                <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded" />
                                <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                                    I agree to the <a href="#" className="font-medium text-indigo-600 hover:underline">Terms and Conditions</a>
                                </label>
                            </div>

                            <div>
                                <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105">
                                    Sign Up
                                </button>
                            </div>
                        </form>
                    )}

                    <p className="mt-8 text-center text-sm text-gray-600">
                        {isLogin ? "Don't have a account? " : 'Already have an account? '}
                        <button onClick={toggleAuthMode} className="font-medium text-indigo-600 hover:text-indigo-500">
                            {isLogin ? 'Sign Up' : 'Sign In'}
                        </button>
                    </p>

                    {/* Demo Info */}
                    <div className="mt-6 text-center text-sm text-gray-500 bg-gray-50 p-3 rounded-lg">
                        <p>💡 <strong>Demo Mode:</strong> Use any email and password to continue</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
