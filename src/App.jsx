import { useState } from 'react';
import HomePage from './components/HomePage';
import EmotionSelectionPage from './components/EmotionSelectionPage';
import StyleSelectionPage from './components/StyleSelectionPage';
import ChatPage from './components/ChatPage';
import SolutionPage from './components/SolutionPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [emotion, setEmotion] = useState(null);
  const [style, setStyle] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);

  const goHome = () => {
    setPage('home');
    setEmotion(null);
    setStyle(null);
    setChatHistory([]);
  };

  const pages = {
    home:      <HomePage onStart={() => setPage('emotion')} />,
    emotion:   <EmotionSelectionPage onSelect={(e) => { setEmotion(e); setPage('style'); }} />,
    style:     <StyleSelectionPage onSelect={(s) => { setStyle(s); setPage('chat'); }} />,
    chat:      <ChatPage emotion={emotion} style={style} onEnd={(h) => { setChatHistory(h); setPage('solution'); }} />,
    solution:  <SolutionPage emotion={emotion} onBack={goHome} />,
  };

  return <div className="min-h-screen">{pages[page]}</div>;
}