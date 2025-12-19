import React, { useState, useEffect } from 'react';
import ImageMatchCard from './components/ImageMatchCard';

// 1. DATA SOURCE: Large Word Bank
const wordBank = [
  {
    word: { en: "DOG", ta: "நாய்", hi: "कुत्ता", te: "కుక్క" },
    image: "/boomcard/dog.jpg"
  },
  {
    word: { en: "CAT", ta: "பூனை", hi: "बिल्ली", te: "పిల్లి" },
    image: "/boomcard/cat.jpg"
  },
  {
    word: { en: "MANGO", ta: "மாம்பழம்", hi: "आम", te: "మామిడి" },
    image: "/boomcard/mango.jpg"
  },
  {
    word: { en: "BALL", ta: "பந்து", hi: "गेंद", te: "బంతి" },
    image: "/boomcard/ball.jpg"
  },
  {
    word: { en: "COW", ta: "மாடு", hi: "गाय", te: "ఆవు" },
    image: "/boomcard/cow.jpg"
  },
  {
    word: { en: "TRAIN", ta: "ரயில்", hi: "ट्रेन", te: "రైలు" },
    image: "/boomcard/train.jpg"
  },
  {
    word: { en: "BOOK", ta: "புத்தகம்", hi: "किताब", te: "పుస్తకం" },
    image: "/boomcard/book.jpg"
  },
  {
    word: { en: "PEN", ta: "பேனா", hi: "कलम", te: "పెన్ను" },
    image: "/boomcard/pen.jpg"
  },
  {
    word: { en: "PENCIL", ta: "பென்சில்", hi: "पेंसिल", te: "పెన్సిల్" },
    image: "/boomcard/pencil.jpg"
  },
  {
    word: { en: "KITE", ta: "பட்டம்", hi: "पतंग", te: "గాలిపటం" },
    image: "/boomcard/kite.jpg"
  },
  {
    word: { en: "TREE", ta: "மரம்", hi: "पेड़", te: "చెట్టు" },
    image: "/boomcard/tree.jpg"
  },
  {
    word: { en: "WATER", ta: "தண்ணீர்", hi: "पानी", te: "నీరు" },
    image: "/boomcard/water.jpeg"
  }
];

function App() {
  const [sessionItems, setSessionItems] = useState([]);

  // 2. RANDOMISATION RULE & VOICE LOADING
  useEffect(() => {
    // Shuffle
    const shuffled = [...wordBank].sort(() => 0.5 - Math.random());
    setSessionItems(shuffled.slice(0, 4));

    // MANDATORY VOICE LOADING: Trigger getVoices() to ensure browser loads them
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }, []);

  return (
    <div style={{
      fontFamily: 'Inter, sans-serif',
      background: '#e0f2fe',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      {/* 3. Render ImageMatchCard with the 4 selected items */}
      {sessionItems.length > 0 && <ImageMatchCard items={sessionItems} />}
    </div>
  );
}

export default App;
