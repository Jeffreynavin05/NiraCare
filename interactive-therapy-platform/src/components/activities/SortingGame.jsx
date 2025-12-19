import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import confetti from 'canvas-confetti';

// Simple Data Model for default categories
const DEFAULT_CONFIG = {
    categories: [
        { id: 'fruit', name: 'Fruits 🍎', dropColor: '#fee2e2' },
        { id: 'vehicle', name: 'Vehicles 🚗', dropColor: '#e0e7ff' }
    ],
    items: [
        { id: 1, icon: '🍌', categoryId: 'fruit' },
        { id: 2, icon: '🚌', categoryId: 'vehicle' },
        { id: 3, icon: '🍇', categoryId: 'fruit' },
        { id: 4, icon: '🚲', categoryId: 'vehicle' }
    ]
};

export default function SortingGame({ config, onComplete }) {
    // Use config or defaults
    const categories = config?.categories || DEFAULT_CONFIG.categories;
    const initialItems = config?.items || DEFAULT_CONFIG.items;

    const [items, setItems] = useState(initialItems);
    const [completeCount, setCompleteCount] = useState(0); // eslint-disable-line no-unused-vars
    const [selectedItem, setSelectedItem] = useState(null); // For tap interaction
    const [draggedItem, setDraggedItem] = useState(null);   // For drag interaction
    const [feedback, setFeedback] = useState(null); // { status: 'correct' | 'wrong', msg: '' }

    // --- Logic Helpers ---
    const checkMatch = (item, categoryId) => {
        if (item.categoryId === categoryId) {
            // Correct
            setFeedback({ status: 'correct', msg: 'Good job!' });

            const newItems = items.filter(i => i.id !== item.id);
            setItems(newItems);
            setCompleteCount(c => c + 1);
            setSelectedItem(null);
            setDraggedItem(null);

            // Check completion
            if (newItems.length === 0) {
                confetti({ particleCount: 100, spread: 70 });
                setTimeout(onComplete, 1500);
            }
        } else {
            // Wrong
            setFeedback({ status: 'wrong', msg: 'Try again!' });
            setTimeout(() => setFeedback(null), 1000);
            setDraggedItem(null);
        }
    };

    // --- Interaction Handlers ---

    // 1. Click/Tap (Accessibility/Mobile fallback)
    const handleItemClick = (item) => {
        setSelectedItem(item);
        setFeedback(null);
    };
    const handleCategoryClick = (category) => {
        if (selectedItem) checkMatch(selectedItem, category.id);
    };

    // 2. Drag and Drop (Desktop/Mouse)
    const handleDragStart = (e, item) => {
        setDraggedItem(item);
        setSelectedItem(item); // Highlight to show what's being dragged
        // e.dataTransfer.setData("text/plain", item.id);
    };

    const handleDragOver = (e) => {
        e.preventDefault(); // Necessary to allow dropping
    };

    const handleDrop = (e, category) => {
        e.preventDefault();
        if (draggedItem) {
            checkMatch(draggedItem, category.id);
        }
    };

    return (
        <div className="flex flex-col items-center gap-md">
            <h3 style={{ color: 'var(--color-indigo)' }}>Drag to sort!</h3>

            {/* Feedback Area */}
            <div style={{ height: '30px', fontWeight: 'bold', color: feedback?.status === 'correct' ? 'green' : 'red' }}>
                {feedback?.msg}
            </div>

            {/* Categories (Buckets) */}
            <div className="flex gap-md justify-center" style={{ width: '100%' }}>
                {categories.map(cat => (
                    <div
                        key={cat.id}
                        onClick={() => handleCategoryClick(cat)}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, cat)}
                        style={{
                            flex: 1,
                            padding: '1.5rem',
                            background: cat.dropColor,
                            border: `3px dashed ${selectedItem ? 'var(--color-indigo)' : 'transparent'}`,
                            borderRadius: '12px',
                            textAlign: 'center',
                            cursor: 'pointer', // Indicates clickable for tap users
                            transition: 'all 0.2s',
                            minHeight: '150px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: draggedItem ? 0.9 : 1
                        }}
                    >
                        <span style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{cat.name.split(' ')[1]}</span>
                        <span style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{cat.name}</span>
                        {selectedItem && <ArrowDown size={20} style={{ marginTop: '10px', opacity: 0.5 }} />}
                    </div>
                ))}
            </div>

            {/* Items Pool */}
            <div style={{
                marginTop: '2rem',
                display: 'flex',
                gap: '1rem',
                minHeight: '100px',
                alignItems: 'center',
                justifyContent: 'center',
                flexWrap: 'wrap'
            }}>
                {items.map(item => (
                    <div
                        key={item.id}
                        draggable={true}
                        onDragStart={(e) => handleDragStart(e, item)}
                        onClick={() => handleItemClick(item)}
                        style={{
                            fontSize: '3rem',
                            padding: '1rem',
                            background: selectedItem?.id === item.id ? '#fffbeb' : 'white',
                            border: selectedItem?.id === item.id ? '2px solid var(--color-saffron)' : '1px solid var(--color-border)',
                            borderRadius: '50%',
                            cursor: 'grab',
                            boxShadow: 'var(--shadow-sm)',
                            transform: selectedItem?.id === item.id ? 'scale(1.1)' : 'scale(1)',
                            transition: 'all 0.2s',
                            userSelect: 'none'
                        }}
                    >
                        {item.icon}
                    </div>
                ))}
                {items.length === 0 && (
                    <div style={{ color: 'var(--color-success)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        All sorted! 🎉
                    </div>
                )}
            </div>
        </div>
    );
}
