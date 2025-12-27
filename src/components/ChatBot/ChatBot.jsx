import React, { useState, useEffect, useRef } from 'react';
import styles from './styles.module.css';

const API_URL = "http://localhost:8000/chat";

const ChatIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 6L6 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selection, setSelection] = useState({ text: null, position: null });

  const messageListRef = useRef(null);

  // Auto-scroll to the latest message
  useEffect(() => {
    if (messageListRef.current) {
      messageListRef.current.scrollTop = messageListRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle text selection
  useEffect(() => {
    const handleMouseUp = () => {
      const selectedText = window.getSelection().toString().trim();
      if (selectedText.length > 10) { // Only show for reasonably long selections
        const range = window.getSelection().getRangeAt(0);
        const rect = range.getBoundingClientRect();
        setSelection({
          text: selectedText,
          position: { top: window.scrollY + rect.bottom + 5, left: window.scrollX + rect.left }
        });
      } else {
        setSelection({ text: null, position: null });
      }
    };

    const handleMouseDown = () => {
        setSelection({ text: null, position: null });
    }

    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousedown', handleMouseDown);


    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousedown', handleMouseDown);
    };
  }, []);

  const handleSubmit = async (e, queryOverride = null, selectedTextOverride = null) => {
    if (e) e.preventDefault();
    const query = queryOverride || inputValue;
    if (!query || isLoading) return;

    const userMessage = { sender: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: query, selected_text: selectedTextOverride }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      const botMessage = { sender: 'bot', text: data.answer };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error("Failed to get response:", error);
      const errorMessage = { sender: 'bot', text: 'Sorry, I am having trouble connecting. Please try again later.' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setSelection({ text: null, position: null }); // Clear selection after asking
    }
  };

  const handleAskAboutSelection = () => {
    if (!selection.text) return;
    setIsOpen(true);
    const query = `Can you explain this selected text?`;
    handleSubmit(null, query, selection.text);
};


  return (
    <>
      {selection.text && (
        <button
          className={styles.askSelectedButton}
          style={{ top: `${selection.position.top}px`, left: `${selection.position.left}px` }}
          onClick={handleAskAboutSelection}
        >
          Ask about this
        </button>
      )}
      <button className={styles.chatButton} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle chat">
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>
      {isOpen && (
        <div className={styles.chatWindow}>
          <div className={styles.chatHeader}>
            <span>AI Textbook Assistant</span>
            <button className={styles.closeButton} onClick={() => setIsOpen(false)}>&times;</button>
          </div>
          <div className={styles.messageList} ref={messageListRef}>
            {messages.length === 0 && (
                <div className={`${styles.message} ${styles.botMessage}`}>
                    Hello! How can I help you with the Physical AI textbook today?
                </div>
            )}
            {messages.map((msg, index) => (
              <div key={index} className={`${styles.message} ${msg.sender === 'user' ? styles.userMessage : styles.botMessage}`}>
                {msg.text}
              </div>
            ))}
            {isLoading && (
                <div className={`${styles.message} ${styles.botMessage}`}>
                    Thinking...
                </div>
            )}
          </div>
          <form className={styles.chatInputForm} onSubmit={handleSubmit}>
            <input
              type="text"
              className={styles.chatInput}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask a question..."
              aria-label="Chat input"
              disabled={isLoading}
            />
            <button type="submit" className={styles.sendButton} disabled={!inputValue || isLoading}>
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
