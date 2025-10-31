import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Brain, GraduationCap, LogOut, BarChart3 } from 'lucide-react'
import { useAuth } from '../../hooks/useAuth.js'
import UserDashboard from '../dashboard/UserDashboard'

function Header() {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const [showDashboard, setShowDashboard] = useState(false);

    const handleLogout = async () => {
        try {
            await logout();
        } catch (_) {
            // ignore, UI will reflect auth state
        } finally {
            navigate('/');
        }
    };

    return (
        <header className="bg-white shadow-sm border-b border-gray-200">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo and Brand */}
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg">
                            <Brain className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">ExamPrep AI</h1>
                            <p className="text-sm text-gray-600">Your Study Companion</p>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 flex items-center space-x-2">
                            <BookOpen className="w-4 h-4" />
                            <span>Study</span>
                        </a>
                        <a href="#practice" className="text-gray-700 hover:text-blue-600 transition-colors duration-200 flex items-center space-x-2">
                            <GraduationCap className="w-4 h-4" />
                            <span>Practice</span>
                        </a>
                        <button
                            onClick={() => setShowDashboard(true)}
                            className="text-gray-700 hover:text-blue-600 transition-colors duration-200 flex items-center space-x-2"
                        >
                            <BarChart3 className="w-4 h-4" />
                            <span>Dashboard</span>
                        </button>
                        <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">
                            About
                        </a>
                    </nav>

                    {/* Logout Button */}
                    <button
                        onClick={handleLogout}
                        className="flex items-center space-x-2 px-4 py-2 text-gray-700 hover:text-red-600 transition-colors duration-200 rounded-lg hover:bg-red-50"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                    </button>
                </div>
            </div>
            
            {/* User Dashboard Modal */}
            <UserDashboard 
                isOpen={showDashboard} 
                onClose={() => setShowDashboard(false)} 
            />
        </header>
    )
}

export default Header
