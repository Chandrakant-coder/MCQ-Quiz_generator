

// export default LandingPage;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, ArrowRight, Github, BookCheck, Target, Award, Star } from 'lucide-react';

// New Component for the Typing Animation
const TypingAnimation = ({ words }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [text, setText] = useState('');

    useEffect(() => {
        if (subIndex === words[index].length + 1 && !isDeleting) {
            setTimeout(() => setIsDeleting(true), 1000);
            return;
        }

        if (subIndex === 0 && isDeleting) {
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % words.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
            setText(words[index].substring(0, subIndex));
        }, isDeleting ? 75 : 150);

        return () => clearTimeout(timeout);
    }, [subIndex, index, isDeleting, words]);

    return (
        <span className="text-indigo-600 font-bold">
            &lt;{text}&gt;
            <span className="animate-ping">|</span>
        </span>
    );
};


// Header specifically for the landing page
const LandingHeader = () => {
    const navigate = useNavigate();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`sticky top-0 left-0 right-0 z-30 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-md' : 'bg-transparent'}`}>
            <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${isScrolled ? 'bg-indigo-600' : 'bg-white'}`}>
                        <Brain className={`w-6 h-6 transition-colors ${isScrolled ? 'text-white' : 'text-indigo-600'}`} />
                    </div>
                    <h1 className={`text-2xl font-bold transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}>ExamPrep AI</h1>
                </div>
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => navigate('/auth')}
                        className={`font-medium px-4 py-2 rounded-lg transition-colors ${isScrolled ? 'text-gray-700 hover:text-indigo-600 hover:bg-gray-200' : 'text-white/90 hover:text-white bg-white/10 hover:bg-white/20'}`}
                    >
                        Login
                    </button>
                    <button
                        onClick={() => navigate('/auth')}
                        className="bg-indigo-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors shadow-lg"
                    >
                        Sign Up
                    </button>
                </div>
            </nav>
        </header>
    );
};

// Footer specifically for the landing page
const LandingFooter = () => (
    <footer className="bg-white border-t border-gray-200">
        <div className="container mx-auto px-6 py-8">
            <div className="grid md:grid-cols-3 gap-8 text-gray-700">
                <div>
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="flex items-center justify-center w-10 h-10 bg-indigo-600 rounded-xl">
                            <Brain className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-gray-900">ExamPrep AI</h1>
                    </div>
                    <p className="text-gray-500">The smartest way to prepare for your exams.</p>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-indigo-600">How It Works</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-indigo-600">About Us</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-indigo-600">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Legal</h3>
                    <ul className="space-y-2">
                        <li><a href="#" className="text-gray-500 hover:text-indigo-600">Privacy Policy</a></li>
                        <li><a href="#" className="text-gray-500 hover:text-indigo-600">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-8 border-t border-gray-200 pt-8 flex justify-between items-center">
                <p className="text-gray-500 text-sm">© 2024 ExamPrep AI. All rights reserved.</p>
                <a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">
                    <Github className="w-5 h-5" />
                </a>
            </div>
        </div>
    </footer>
);


// Main Landing Page Component
const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-slate-50 text-gray-800 font-sans">
            <LandingHeader />
            <main>
                {/* Hero Section */}
                <section className="relative pt-24 pb-20 text-white">
                    <div className="absolute inset-0 bg-gray-900">
                        <img
                            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
                            alt="Student focused on studying"
                            className="w-full h-full object-cover opacity-30"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent"></div>
                    </div>
                    <div className="relative container mx-auto px-6 pt-12 text-center">
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tighter">
                            Unlock Your Potential, Ace Every Exam
                        </h1>
                        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-200">
                            Stop memorizing, start understanding. Our AI-driven platform transforms your study materials into interactive quizzes, helping you learn faster and retain more.
                        </p>
                        <div className="mt-10">
                            <button
                                onClick={() => navigate('/auth')}
                                className="bg-indigo-600 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-2xl flex items-center mx-auto"
                            >
                                Start Your Free Trial <ArrowRight className="w-5 h-5 ml-2" />
                            </button>
                        </div>
                    </div>
                </section>

                {/* New Animated Section */}
                <section className="bg-white py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                            Learning with ExamPrep AI made <br />
                            <TypingAnimation words={["Practical", "Affordable", "Effective"]} />
                        </h2>
                        <p className="mt-6 max-w-3xl mx-auto text-lg text-gray-600">
                            Take your exam preparation to the next level with an AI-powered study ecosystem. An entire learning environment at your fingertips to make studying efficient and fun.
                        </p>
                    </div>
                </section>

                {/* Why Choose Us Section */}
                <section className="bg-slate-50 py-20 border-y border-gray-200">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">The Ultimate Toolkit for Exam Success</h2>
                            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">Everything you need to turn study time into a strategic advantage.</p>
                        </div>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-2">
                                <BookCheck className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
                                <h3 className="text-xl font-bold text-gray-900">Personalized Practice</h3>
                                <p className="mt-2 text-gray-600">Generate unlimited questions from your own notes, lectures, and textbooks.</p>
                            </div>
                            <div className="text-center p-2">
                                <Target className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
                                <h3 className="text-xl font-bold text-gray-900">Targeted Learning</h3>
                                <p className="mt-2 text-gray-600">Identify and focus on your weak areas for the most effective use of your time.</p>
                            </div>
                            <div className="text-center p-2">
                                <Award className="w-12 h-12 mx-auto text-indigo-600 mb-4" />
                                <h3 className="text-xl font-bold text-gray-900">Exam Day Confidence</h3>
                                <p className="mt-2 text-gray-600">Build confidence by practicing with questions that mirror the real exam.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="py-20 bg-white">
                    <div className="container mx-auto px-6">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Go from Study Material to Mastery in Minutes</h2>
                        </div>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-8">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full text-xl font-bold">1</div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">Upload Your Content</h3>
                                        <p className="text-gray-600 mt-1">Easily upload your PDF notes, PowerPoint slides, or any text-based document.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full text-xl font-bold">2</div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">AI Analysis & Question Generation</h3>
                                        <p className="text-gray-600 mt-1">Our intelligent engine scans your material and creates a variety of relevant questions.</p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full text-xl font-bold">3</div>
                                    <div>
                                        <h3 className="text-xl font-semibold text-gray-900">Practice and Master</h3>
                                        <p className="text-gray-600 mt-1">Take quizzes, chat with the AI for explanations, and track your progress.</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <img src="https://images.unsplash.com/photo-1516542076529-1ea38s54896f2?q=80&w=1974&auto=format&fit=crop" alt="Laptop with code" className="rounded-2xl shadow-2xl" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Testimonial Section */}
                <section className="bg-slate-50 py-20 border-t border-gray-200">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Trusted by Students Everywhere</h2>
                        <div className="mt-12 max-w-2xl mx-auto">
                            <div className="bg-white p-8 rounded-xl border border-gray-200">
                                <div className="flex justify-center mb-4">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                                </div>
                                <p className="text-lg text-gray-700 italic">"This tool was a game-changer for my finals. I was able to focus on my weakest subjects and felt more prepared than ever before. I can't recommend it enough!"</p>
                                <div className="mt-6">
                                    <img src="https://i.pravatar.cc/80?u=a042581f4e29026704d" alt="Student testimonial" className="w-16 h-16 rounded-full mx-auto" />
                                    <p className="font-semibold text-gray-900 mt-4">Priya Sharma</p>
                                    <p className="text-gray-500">Engineering Student</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <LandingFooter />
        </div>
    );
};

export default LandingPage;
