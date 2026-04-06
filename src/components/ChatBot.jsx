import React, { useState, useRef, useEffect } from 'react';
import '../styles/ChatBot.css';
import { sendMessage } from '../api/chat';

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! How can I help you with our gaming headphones today?' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    // Auto-scroll to latest message
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            // Focus input when opened
            setTimeout(() => inputRef.current?.focus(), 300);
        }
    }, [messages, isOpen, isLoading]);

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user', content: input.trim() };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        const apiMessages = [...messages, userMessage];

        try {
            const data = await sendMessage(apiMessages);
            const botReply = data.choices?.[0]?.message?.content || 'No response';

            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: botReply }
            ]);
        } catch (error) {
            console.error('Chat error:', error);
            setMessages(prev => [
                ...prev, 
                { role: 'assistant', content: 'Sorry, I am experiencing connection issues right now. Please try again later.' }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="chatbot-wrapper">
            {/* Chat Window */}
            <div className={`chatbot-window glass-card ${isOpen ? 'open' : ''}`}>
                <div className="chatbot-header">
                    <div className="chatbot-header-info">
                        <span className="material-symbols-outlined chatbot-icon">support_agent</span>
                        <h3 className="chatbot-title">Support Bot</h3>
                    </div>
                    <button className="chatbot-close-btn" onClick={() => setIsOpen(false)}>
                        <span className="material-symbols-outlined">close</span>
                    </button>
                </div>

                <div className="chatbot-messages">
                    {messages.map((msg, index) => (
                        <div key={index} className={`chat-bubble-container ${msg.role === 'user' ? 'user-container' : 'bot-container'}`}>
                            <div className={`chat-bubble ${msg.role === 'user' ? 'user-bubble' : 'bot-bubble'}`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    
                    {isLoading && (
                        <div className="chat-bubble-container bot-container">
                            <div className="chat-bubble bot-bubble typing-indicator">
                                <span></span><span></span><span></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                <div className="chatbot-input-area">
                    <input
                        ref={inputRef}
                        type="text"
                        className="chatbot-input"
                        placeholder="Ask about our headphones..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        disabled={isLoading}
                    />
                    <button 
                        className="chatbot-send-btn" 
                        onClick={handleSendMessage}
                        disabled={!input.trim() || isLoading}
                    >
                        <span className="material-symbols-outlined">send</span>
                    </button>
                </div>
            </div>

            {/* Floating Toggle Button */}
            <button 
                className={`chatbot-toggle-btn ${isOpen ? 'hidden' : ''}`}
                onClick={() => setIsOpen(true)}
            >
                <span className="material-symbols-outlined">chat</span>
            </button>
        </div>
    );
};

export default ChatBot;
