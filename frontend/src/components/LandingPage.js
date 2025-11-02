import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, GraduationCap, Users } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-blue-600 text-white">
      <nav className="p-4">
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8" />
          <span className="text-2xl font-bold">College AI Assistant</span>
        </div>
      </nav>
      <div className="text-center py-20">
        <h1 className="text-5xl font-bold mb-6">Your Intelligent Campus Companion</h1>
        <p className="text-xl mb-8">AI-powered assistance for students and faculty.</p>
        <button onClick={() => navigate('/register')} className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold">Get Started</button>
      </div>
      <div className="grid md:grid-cols-3 gap-8 p-8">
        <div className="bg-white text-purple-600 p-8 rounded-xl">
          <GraduationCap className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold">Personalized Learning</h3>
          <p>Get customized study recommendations.</p>
        </div>
        <div className="bg-white text-purple-600 p-8 rounded-xl">
          <Users className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold">Collaboration Tools</h3>
          <p>Work seamlessly with classmates.</p>
        </div>
        <div className="bg-white text-purple-600 p-8 rounded-xl">
          <Bot className="w-12 h-12 mb-4" />
          <h3 className="text-xl font-bold">24/7 AI Assistance</h3>
          <p>Get instant answers anytime.</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;