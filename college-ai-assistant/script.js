class CollegeAIAssistant {
    constructor() {
        this.conversationHistory = [];
        this.currentModel = 'college-pro';
        this.isDarkMode = false;
        this.isTyping = false;
        this.initializeApp();
    }

    initializeApp() {
        this.loadConversationHistory();
        this.setupEventListeners();
        this.applySavedSettings();
    }

    setupEventListeners() {
        const textarea = document.getElementById('message-input');
        if (textarea) {
            textarea.addEventListener('input', this.autoResizeTextarea.bind(this));
            textarea.addEventListener('keydown', this.handleTextareaKeydown.bind(this));
        }
        this.renderChatHistory();
    }

    autoResizeTextarea() {
        const textarea = document.getElementById('message-input');
        textarea.style.height = 'auto';
        textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }

    handleTextareaKeydown(event) {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            this.sendMessage();
        }
    }

    async sendMessage() {
        const input = document.getElementById('message-input');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;

        this.addMessageToUI(message, 'user');
        input.value = '';
        this.autoResizeTextarea();

        this.showTypingIndicator();
        this.isTyping = true;

        setTimeout(() => {
            this.hideTypingIndicator();
            this.isTyping = false;
            const response = this.generateAIResponse(message);
            this.addMessageToUI(response, 'assistant');
            this.saveToConversationHistory(message, response);
        }, 1000 + Math.random() * 1000);
    }

    generateAIResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        
        if (lowerMessage.includes('schedule') || lowerMessage.includes('calendar') || lowerMessage.includes('timetable')) {
            return this.getScheduleResponse();
        } else if (lowerMessage.includes('performance') || lowerMessage.includes('grade') || lowerMessage.includes('score')) {
            return this.getPerformanceResponse();
        } else if (lowerMessage.includes('material') || lowerMessage.includes('resource') || lowerMessage.includes('document')) {
            return this.getMaterialsResponse();
        } else if (lowerMessage.includes('attendance') || lowerMessage.includes('present') || lowerMessage.includes('absent')) {
            return this.getAttendanceResponse();
        } else if (lowerMessage.includes('report') || lowerMessage.includes('generate') || lowerMessage.includes('analytics')) {
            return this.getReportResponse();
        } else if (lowerMessage.includes('research') || lowerMessage.includes('paper') || lowerMessage.includes('study')) {
            return this.getResearchResponse();
        } else {
            return this.getDefaultResponse();
        }
    }

    getScheduleResponse() {
        return `**📅 Your Weekly Schedule - October 2025**

**Monday:**
• **Algorithms & Data Structures** - 9:00 AM to 11:00 AM (Room 301)
• **Office Hours** - 2:00 PM to 4:00 PM (Faculty Office)
• **Department Meeting** - 4:30 PM (Conference Room A)

**Tuesday:**
• **Advanced Programming** - 10:00 AM to 12:00 PM (Lab 205)
• **Student Consultations** - 3:00 PM to 5:00 PM

**Wednesday:**
• **Faculty Development** - 9:00 AM to 10:00 AM
• **Algorithms Lab** - 1:00 PM to 3:00 PM (Computer Lab)
• **Research Committee** - 4:00 PM

**Thursday:**
• **Data Structures Lab** - 9:00 AM to 11:00 AM
• **Thesis Supervision** - 2:00 PM to 4:00 PM

**Friday:**
• **Research Work** - Full Day
• **Weekly Review** - 3:00 PM to 4:00 PM

**Upcoming Events:**
• **Midterm Exams** - November 15-20, 2025
• **Faculty Conference** - November 25, 2025
• **Semester Break** - December 20, 2025 to January 5, 2026

Would you like me to help you schedule additional office hours or set reminders for any of these events?`;
    }

    getPerformanceResponse() {
        return `**📊 Student Performance Analytics - Fall 2025**

**Overall Class Performance:**
• **Average Score:** 81.6% 📈 (+2.4% from last month)
• **Assignment Completion:** 87%
• **Class Participation:** 78%
• **Attendance Rate:** 91.3%

**Top Performing Students:**
1. **Emily Chen** - 94% 🏆
2. **Marcus Rodriguez** - 92% 
3. **Sarah Johnson** - 89%
4. **David Kim** - 88%
5. **Jessica Williams** - 87%

**Areas Needing Attention:**
• **3 students** below 70% threshold
• **Assignment #3** had lowest average (72%)
• **Week 7** showed decreased participation

**Performance by Category:**
| Category | Average | Trend |
|----------|---------|-------|
| Assignments | 84% | 📈 |
| Quizzes | 79% | 📈 |
| Projects | 82% | 📊 |
| Participation | 78% | 📈 |

**Recommendations:**
1. Schedule extra help sessions for struggling students
2. Review Assignment #3 concepts in next class
3. Consider group work for Week 8 topics

Would you like detailed analytics for any specific student or assignment?`;
    }

    getMaterialsResponse() {
        return `**📚 Course Materials & Resources**

**Available for Algorithms Course:**
• **Lecture Slides** (Weeks 1-12)
  - Introduction to Algorithms
  - Sorting Algorithms
  - Graph Theory
  - Dynamic Programming

• **Lab Manuals & Exercises**
  - Programming Assignments (with solutions)
  - Practice Problems
  - Code Examples in Python/Java

• **Recommended Textbooks:**
  - "Introduction to Algorithms" by Cormen et al.
  - "Algorithm Design Manual" by Skiena
  - "Grokking Algorithms" by Bhargava

**Data Structures Course Materials:**
• **Video Lectures** (45 hours total)
• **Interactive Coding Exercises**
• **Project Templates & Guidelines**
• **Reference Sheets & Cheatsheets**

**New Uploads This Week:**
• Midterm Review Package 📦
• Project Submission Guidelines
• Research Paper Templates
• Conference Presentation Slides

**Quick Access Links:**
• [Course Website](https://college.edu/cs301)
• [Online Code Editor](https://college.edu/code)
• [Student Forum](https://college.edu/forum)

Need me to organize these materials differently or upload new content?`;
    }

    getAttendanceResponse() {
        return `**✅ Attendance Summary - October 2025**

**Your Attendance:**
• **Total Working Days:** 23
• **Days Present:** 21
• **Attendance Rate:** 91.3% ✅
• **Absences:** 2 days (Medical Leave)

**Student Attendance Overview:**
• **Class Average:** 88.2%
• **Perfect Attendance:** 18 students 🎉
• **Satisfactory (>90%):** 25 students
• **Needs Improvement (<75%):** 3 students ⚠️

**Detailed Breakdown:**
| Period | Your Attendance | Class Average |
|--------|-----------------|---------------|
| Week 1 | 100% | 95% |
| Week 2 | 100% | 92% |
| Week 3 | 80% | 88% |
| Week 4 | 100% | 90% |
| Current | 100% | 86% |

**Students Needing Attention:**
1. **Alex Thompson** - 68% (8 absences)
2. **Maria Garcia** - 72% (6 absences)
3. **James Wilson** - 74% (5 absences)

**Action Items:**
• Send attendance reports to department
• Schedule meetings with students below 75%
• Update attendance records in system

Would you like me to generate an official attendance report or contact any students?`;
    }

    getReportResponse() {
        return `**📋 Report Generation Center**

I can help you create the following academic reports:

**1. Student Performance Report** 📊
- Overall class performance
- Individual student progress
- Grade distribution analysis
- Comparative analytics

**2. Attendance Summary Report** ✅
- Monthly attendance trends
- Student attendance patterns
- Absence reasons analysis
- Compliance reporting

**3. Course Progress Report** 📚
- Curriculum completion status
- Learning objective tracking
- Assessment results
- Improvement recommendations

**4. Research Activity Report** 🔬
- Publication tracking
- Grant applications
- Conference participation
- Research milestones

**5. Departmental Report** 🏫
- Faculty workload analysis
- Resource utilization
- Student feedback summary
- Strategic planning data

**Available Formats:**
- PDF Document
- Excel Spreadsheet
- PowerPoint Presentation
- Interactive Dashboard

**Quick Generation:**
\`\`\`python
# Example: Generate performance report
report = generate_report(
    type="performance",
    period="monthly",
    format="pdf",
    include_charts=True
)
\`\`\`

Which report would you like to generate, and for what time period?`;
    }

    getResearchResponse() {
        return `**🔬 Research Assistance**

I can help you with various research activities:

**Literature Review:**
• Recent publications in your field
• Citation analysis and trends
• Research gap identification

**Data Analysis:**
\`\`\`python
import pandas as pd
import matplotlib.pyplot as plt

# Sample research data analysis
data = pd.read_csv('research_data.csv')
results = analyze_trends(data)
generate_visualizations(results)
\`\`\`

**Grant Writing:**
• Proposal templates and guidelines
• Budget planning assistance
• Timeline development
• Compliance requirements

**Publication Support:**
• Journal selection recommendations
• Manuscript formatting
• Citation management
• Submission checklist

**Current Research Trends in Computer Science:**
1. **AI and Machine Learning** - Explainable AI, Federated Learning
2. **Quantum Computing** - Algorithm development, Applications
3. **Cybersecurity** - Zero-trust architecture, AI-powered security
4. **Human-Computer Interaction** - AR/VR interfaces, Accessibility

**Available Resources:**
• Access to academic databases
• Citation management tools
• Statistical analysis software
• Research collaboration platforms

What specific research area would you like to explore?`;
    }

    getDefaultResponse() {
        const randomTips = [
            "Try asking about student performance analytics for detailed insights.",
            "I can help you generate various academic reports with just a few clicks.",
            "Need to organize course materials? I can categorize and suggest improvements.",
            "Ask me about upcoming deadlines or schedule conflicts.",
            "I can assist with research paper organization and literature reviews."
        ];
        
        const randomTip = randomTips[Math.floor(Math.random() * randomTips.length)];
        
        return `I understand you're asking about academic matters. As your College AI Assistant, I'm here to help with:

**🎯 What I can do for you:**
• **Schedule Management** - View and organize your calendar
• **Student Analytics** - Performance tracking and insights
• **Course Materials** - Resource organization and access
• **Attendance Tracking** - Monitor and report attendance
• **Report Generation** - Create comprehensive academic reports
• **Research Support** - Literature review and data analysis

**💡 ${randomTip}**

**🔍 Try these specific questions:**
• "Show me this week's schedule"
• "How are students performing in Assignment 3?"
• "Generate a monthly attendance report"
• "What research papers are trending in AI?"
• "Help me organize course materials for Algorithms"

What would you like to focus on today?`;
    }

    addMessageToUI(message, sender) {
        const messagesContainer = document.getElementById('messages-container');
        const messageElement = this.createMessageElement(message, sender);
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    createMessageElement(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const timestamp = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        const avatar = sender === 'user' ? '👤' : '🎓';
        const senderName = sender === 'user' ? 'You' : 'College AI Assistant';
        
        messageDiv.innerHTML = `
            <div class="avatar">${avatar}</div>
            <div class="message-content">
                <div class="message-sender">${senderName}</div>
                <div class="message-text">${this.formatMessage(message)}</div>
                <div class="message-time">${timestamp}</div>
            </div>
        `;
        
        return messageDiv;
    }

    formatMessage(text) {
        // Convert markdown-like syntax to HTML
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/```([\s\S]*?)```/g, '<div class="code-block"><div class="code-header">Code</div><div class="code-content">$1</div></div>')
            .replace(/\n/g, '<br>')
            .replace(/\•/g, '•')
            .replace(/\|(.*?)\|/g, '<table><tr><td>$1</td></tr></table>');
    }

    showTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.style.display = 'flex';
            const messagesContainer = document.getElementById('messages-container');
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.style.display = 'none';
        }
    }

    saveToConversationHistory(userMessage, aiResponse) {
        const chat = {
            id: Date.now(),
            title: userMessage.substring(0, 30) + (userMessage.length > 30 ? '...' : ''),
            timestamp: new Date().toISOString(),
            messages: [
                { role: 'user', content: userMessage },
                { role: 'assistant', content: aiResponse }
            ]
        };
        
        this.conversationHistory.unshift(chat);
        this.saveConversationHistory();
        this.renderChatHistory();
    }

    loadConversationHistory() {
        const saved = localStorage.getItem('collegeAI_chatHistory');
        if (saved) {
            this.conversationHistory = JSON.parse(saved);
        }
    }

    saveConversationHistory() {
        localStorage.setItem('collegeAI_chatHistory', JSON.stringify(this.conversationHistory));
    }

    renderChatHistory() {
        const historyList = document.getElementById('chat-history-list');
        if (!historyList) return;

        historyList.innerHTML = '';
        
        this.conversationHistory.slice(0, 10).forEach(chat => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <i class="fas fa-message"></i>
                <span>${chat.title}</span>
            `;
            historyItem.onclick = () => this.loadChat(chat.id);
            historyList.appendChild(historyItem);
        });
    }

    loadChat(chatId) {
        const chat = this.conversationHistory.find(c => c.id === chatId);
        if (chat) {
            const messagesContainer = document.getElementById('messages-container');
            messagesContainer.innerHTML = '';
            
            chat.messages.forEach(msg => {
                this.addMessageToUI(msg.content, msg.role);
            });
        }
    }

    applySavedSettings() {
        const savedTheme = localStorage.getItem('collegeAI_theme');
        if (savedTheme === 'dark') {
            this.toggleDarkMode(true);
        }
        
        const savedModel = localStorage.getItem('collegeAI_model');
        if (savedModel) {
            this.currentModel = savedModel;
            document.getElementById('model-select').value = savedModel;
        }
    }
}

// Global functions for HTML event handlers
let collegeAI;

document.addEventListener('DOMContentLoaded', function() {
    collegeAI = new CollegeAIAssistant();
});

function sendMessage() {
    if (collegeAI) {
        collegeAI.sendMessage();
    }
}

function handleInputKeydown(event) {
    if (collegeAI) {
        collegeAI.handleTextareaKeydown(event);
    }
}

function quickPrompt(type) {
    const prompts = {
        schedule: "What's my schedule for this week?",
        performance: "Show me student performance analytics",
        materials: "What course materials are available?",
        attendance: "Generate attendance report for this month",
        report: "I need to create a performance report",
        research: "Help me with research paper organization"
    };
    
    const input = document.getElementById('message-input');
    if (input && prompts[type]) {
        input.value = prompts[type];
        input.focus();
        collegeAI.autoResizeTextarea();
    }
}

function startNewChat() {
    const messagesContainer = document.getElementById('messages-container');
    if (messagesContainer) {
        messagesContainer.innerHTML = `
            <div class="message assistant-message welcome-message">
                <div class="avatar">🎓</div>
                <div class="message-content">
                    <div class="message-sender">College AI Assistant</div>
                    <div class="message-text">
                        <h3>Welcome to Your College AI Assistant! 🎓</h3>
                        <p>I'm here to help you with all academic needs. What would you like to know?</p>
                    </div>
                    <div class="message-time">Just now</div>
                </div>
            </div>
        `;
    }
}

function toggleDarkMode(force) {
    const body = document.body;
    const isDark = force !== undefined ? force : !body.hasAttribute('data-theme');
    
    if (isDark) {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('collegeAI_theme', 'dark');
    } else {
        body.removeAttribute('data-theme');
        localStorage.setItem('collegeAI_theme', 'light');
    }
}

function changeModel() {
    const select = document.getElementById('model-select');
    if (select && collegeAI) {
        collegeAI.currentModel = select.value;
        localStorage.setItem('collegeAI_model', select.value);
    }
}

function exportChat() {
    if (collegeAI && collegeAI.conversationHistory.length > 0) {
        const dataStr = JSON.stringify(collegeAI.conversationHistory, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `college-ai-chat-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    } else {
        alert('No chat history to export.');
    }
}

function toggleAttachment() {
    const modal = document.getElementById('attachment-modal');
    if (modal) {
        modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    }
}

function toggleVoiceInput() {
    alert('Voice input feature coming soon!');
}

function handleFileUpload(type) {
    alert(`Would upload ${type} file in real implementation`);
    toggleAttachment();
}