import React from 'react'
import { Heart, Github, MessageCircle, Mail } from 'lucide-react'

function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200 mt-16">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="md:col-span-2">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">AI</span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">ExamPrep AI</h3>
                        </div>
                        <p className="text-gray-600 mb-4 max-w-md">
                            Your intelligent study companion for ESE and MSE exam preparation.
                            Upload study materials and get personalized practice questions and explanations.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                                <MessageCircle className="w-5 h-5" />
                            </a>
                            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                                <Mail className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    How it Works
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    Study Tips
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    FAQ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    Contact Support
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Exam Types */}
                    <div>
                        <h4 className="font-semibold text-gray-900 mb-4">Exam Types</h4>
                        <ul className="space-y-2">
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    ESE (Engineering Services)
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    MSE (Management Services)
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200">
                                    Other Competitive Exams
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-200 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-600 text-sm">
                        © 2024 ExamPrep AI. All rights reserved.
                    </p>
                    <div className="flex items-center space-x-4 mt-4 md:mt-0">
                        <a href="#" className="text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200">
                            Privacy Policy
                        </a>
                        <a href="#" className="text-gray-600 hover:text-blue-600 text-sm transition-colors duration-200">
                            Terms of Service
                        </a>
                        <span className="text-gray-400 text-sm">
                            Made with <Heart className="w-4 h-4 inline text-red-500" /> for students
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
