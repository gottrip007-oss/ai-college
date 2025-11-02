import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../App';
import { Bot, Send } from 'lucide-react';

const Dashboard = () => {
  const { user, setUser } = useContext(AuthContext);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/dashboard`).then(res => setStats(res.data.stats));
    axios.get(`${process.env.REACT_APP_API_URL}/messages`).then(res => setMessages(res.data));
  }, []);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;
    const res = await axios.post(`${process.env.REACT_APP_API_URL}/messages`, { text: inputText });
    setMessages([...messages, ...res.data]);
    setInputText('');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4 flex justify-between">
        <div className="flex items-center gap-2">
          <Bot className="w-8 h-8 text-purple-600" />
          <span className="text-2xl font-bold">College AI Assistant</span>
        </div>
        <button onClick={handleLogout} className="text-red-600">Logout</button>
      </nav>
      <div className="p-8">
        <h2>Welcome, {user?.name}!</h2>
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold">{stats.students || 0}</div>
            <div>Students</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold">{stats.attendance || 0}%</div>
            <div>Attendance</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold">{stats.performance || 0}%</div>
            <div>Performance</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm">
            <div className="text-3xl font-bold">{stats.faculty || 0}</div>
            <div>Faculty</div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h3 className="text-xl font-bold mb-4">AI Chat</h3>
          <div className="h-64 overflow-y-auto mb-4 space-y-2">
            {messages.map((msg, i) => (
              <div key={i} className={`p-2 rounded ${msg.sender === 'user' ? 'bg-blue-100' : 'bg-gray-100'}`}>
                <strong>{msg.sender === 'assistant' ? 'AI:' : 'You:'}</strong> {msg.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything..."
              className="flex-1 px-4 py-2 border rounded-lg"
            />
            <button onClick={handleSendMessage} className="bg-purple-600 text-white p-2 rounded-lg">
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;