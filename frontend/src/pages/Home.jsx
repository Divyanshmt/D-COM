import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Mock news data
const mockNews = [
  { id: 1, title: "Breaking: AI Breakthrough in Medical Diagnosis", category: "Technology" },
  { id: 2, title: "Global Climate Summit Reaches Historic Agreement", category: "Environment" },
  { id: 3, title: "New Space Mission Discovers Water on Mars", category: "Science" },
  { id: 4, title: "Revolutionary Electric Car Sets Speed Record", category: "Automotive" },
  { id: 5, title: "No Application Revolutionizes Technology", category: "Technology" },
  { id: 6, title: "Breakthrough in Quantum Computing Research", category: "Technology" },
  { id: 7, title: "New Species Discovered in Amazon Rainforest", category: "Science" },
  { id: 8, title: "Global Economic Recovery Shows Strong Signs", category: "Business" },
  { id: 9, title: "Revolutionary Cancer Treatment Shows Promise", category: "Health" },
  { id: 10, title: "Space Tourism Takes First Commercial Flight", category: "Space" }
];

export default function Home() {
  const navigate = useNavigate();
  const [clickCounts, setClickCounts] = useState({});
  const [showNewsDetail, setShowNewsDetail] = useState(false);
  const [selectedNews, setSelectedNews] = useState(null);

  // Initialize click counts from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('newsClickCounts');
    if (saved) {
      setClickCounts(JSON.parse(saved));
    }
  }, []);

  // Reset click counts when returning from chat (ensures 5 clicks needed every time)
  useEffect(() => {
    // Clear click counts when component mounts (user returned from chat)
    setClickCounts({});
    localStorage.removeItem('newsClickCounts');
  }, []);

  // Save click counts to localStorage
  useEffect(() => {
    if (Object.keys(clickCounts).length > 0) {
      localStorage.setItem('newsClickCounts', JSON.stringify(clickCounts));
    }
  }, [clickCounts]);

  const handleNewsClick = (newsId) => {
    const newCounts = { ...clickCounts };
    newCounts[newsId] = (newCounts[newsId] || 0) + 1;
    setClickCounts(newCounts);

    // Check if 5th news has been clicked 5 times (secret)
    if (newsId === 5 && newCounts[newsId] >= 5) {
      navigate('/chat');
      return;
    }

    // Show news detail only for non-5th news items
    if (newsId !== 5) {
      setSelectedNews(mockNews.find(n => n.id === newsId));
      setShowNewsDetail(true);
    }
  };

  const closeNewsDetail = () => {
    setShowNewsDetail(false);
    setSelectedNews(null);
  };

  return (
    <div className="news-container">
      <header className="news-header">
        <h1>📰 Latest News Headlines</h1>
        <p>Click on any headline to read more.</p>
      </header>

      <div className="news-grid">
        {mockNews.map((news) => (
          <div 
            key={news.id} 
            className="news-card"
            onClick={() => handleNewsClick(news.id)}
          >
            <div className="news-category">{news.category}</div>
            <h3 className="news-title">{news.title}</h3>
          </div>
        ))}
      </div>

      {/* News Detail Modal */}
      {showNewsDetail && selectedNews && (
        <div className="news-modal-overlay" onClick={closeNewsDetail}>
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedNews.title}</h2>
              <button className="close-btn" onClick={closeNewsDetail}>×</button>
            </div>
            <div className="modal-content">
              <p className="news-category-badge">{selectedNews.category}</p>
              <p className="news-summary">
                This is a detailed summary of the news article "{selectedNews.title}". 
                The content would include comprehensive information about the topic, 
                background context, and implications for the future.
              </p>
              <p className="news-body">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
                tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
                quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="news-body">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
                eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt 
                in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
            <div className="modal-footer">
              {selectedNews.id === 5 && (
                <p className="special-note">
                  Chidiyaghar Inaugration Suspended.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="news-footer">
        <button onClick={() => navigate('/chat')} className="chat-btn">
          🚀 Go to Chat
        </button>
      </div>
    </div>
  );
}

