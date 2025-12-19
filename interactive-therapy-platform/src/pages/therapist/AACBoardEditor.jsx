import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { ArrowLeft, Save } from 'lucide-react';

export default function AACBoardEditor() {
    const { id } = useParams();
    const navigate = useNavigate();
    const isNew = id === 'new';

    const [boardName, setBoardName] = useState('');
    const [category, setCategory] = useState('Needs');
    const [gridSize, setGridSize] = useState('3x3');
    const [cards, setCards] = useState([]);
    const [editingCardIndex, setEditingCardIndex] = useState(null);
    const [showImageLibrary, setShowImageLibrary] = useState(false);
    const [imageLibrary, setImageLibrary] = useState([]);
    const [selectedImages, setSelectedImages] = useState([]);

    useEffect(() => {
        if (!isNew) {
            loadBoard();
        } else {
            // Initialize empty grid
            const [rows, cols] = gridSize.split('x').map(Number);
            setCards(Array(rows * cols).fill(null));
        }
    }, [id, gridSize]);

    const loadBoard = async () => {
        const boards = await dbRequest.getAACBoards();
        const board = boards.find(b => b.id.toString() === id);
        if (board) {
            setBoardName(board.name);
            setCategory(board.category);
            setGridSize(board.gridSize);
            setCards(board.cards || []);
        }
    };

    const handleSave = async () => {
        const boardData = {
            name: boardName,
            category,
            gridSize,
            cards: cards.filter(c => c !== null)
        };

        if (isNew) {
            await dbRequest.addAACBoard(boardData);
        } else {
            await dbRequest.updateAACBoard({ ...boardData, id: parseInt(id) });
        }

        navigate('/therapist/aac-boards');
    };

    const handleCardEdit = (index) => {
        setEditingCardIndex(index);
    };

    const handleCardSave = (index, cardData) => {
        const newCards = [...cards];
        newCards[index] = cardData;
        setCards(newCards);
        setEditingCardIndex(null);
    };

    const handleCardDelete = (index) => {
        const newCards = [...cards];
        newCards[index] = null;
        setCards(newCards);
    };

    const handleLoadImageLibrary = async (e) => {
        const files = Array.from(e.target.files);
        const imageFiles = files.filter(f => f.type.startsWith('image/'));

        const library = await Promise.all(
            imageFiles.map(async (file, index) => {
                const name = file.name.replace(/\.(webp|png|jpg|jpeg)$/i, '');
                const base64 = await fileToBase64(file);
                return {
                    id: `lib-${index}`,
                    name: capitalizeWords(name.replace(/_/g, ' ')),
                    image: base64
                };
            })
        );

        setImageLibrary(library);
        setShowImageLibrary(true);
    };

    const fileToBase64 = (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const capitalizeWords = (str) => {
        return str.split(' ').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
        ).join(' ');
    };

    const handleImageSelect = (img) => {
        const [rows, cols] = gridSize.split('x').map(Number);
        const maxImages = rows * cols;

        if (selectedImages.includes(img.id)) {
            setSelectedImages(selectedImages.filter(id => id !== img.id));
        } else if (selectedImages.length < maxImages) {
            setSelectedImages([...selectedImages, img.id]);
        } else {
            alert(`You can only select ${maxImages} images for a ${gridSize} grid`);
        }
    };

    const handleImportSelected = () => {
        const selected = imageLibrary.filter(img => selectedImages.includes(img.id));
        const newCards = selected.map((img, index) => ({
            id: index + 1,
            icon: '',
            labelPrimary: img.name,
            labelSecondary: '',
            audioText: img.name,
            image: img.image
        }));

        setCards(newCards);
        setShowImageLibrary(false);
        setSelectedImages([]);
    };

    const [rows, cols] = gridSize.split('x').map(Number);

    return (
        <div>
            <Link to="/therapist/aac-boards" className="flex items-center gap-sm" style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', marginBottom: '1rem' }}>
                <ArrowLeft size={16} /> Back to AAC Boards
            </Link>

            <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
                <h1 style={{ color: 'var(--color-indigo)' }}>{isNew ? 'Create' : 'Edit'} AAC Board</h1>
                <button className="btn btn-primary" onClick={handleSave}>
                    <Save size={18} style={{ marginRight: '5px' }} /> Save Board
                </button>
            </div>

            {/* Board Configuration */}
            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>Board Settings</h3>
                <div className="flex flex-col gap-md" style={{ marginTop: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Board Name</label>
                        <input
                            className="input"
                            value={boardName}
                            onChange={e => setBoardName(e.target.value)}
                            placeholder="e.g., Basic Needs Board"
                            style={{ width: '100%', padding: '0.5rem' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Category</label>
                        <select
                            className="input"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            style={{ width: '100%', padding: '0.5rem' }}
                        >
                            <option value="Needs">Needs</option>
                            <option value="Food">Food</option>
                            <option value="Emotions">Emotions</option>
                            <option value="Actions">Actions</option>
                            <option value="Custom">Custom</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>Grid Size</label>
                        <select
                            className="input"
                            value={gridSize}
                            onChange={e => setGridSize(e.target.value)}
                            style={{ width: '100%', padding: '0.5rem' }}
                        >
                            <option value="2x2">2x2</option>
                            <option value="2x3">2x3</option>
                            <option value="3x3">3x3</option>
                        </select>
                    </div>
                    <div>
                        <label className="btn btn-secondary" style={{ cursor: 'pointer', display: 'inline-block', width: '100%' }}>
                            📁 Import from Library
                            <input
                                type="file"
                                multiple
                                accept="image/*"
                                onChange={handleLoadImageLibrary}
                                style={{ display: 'none' }}
                            />
                        </label>
                    </div>
                </div>
            </div>

            {/* Image Library Modal */}
            {showImageLibrary && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div className="card" style={{
                        maxWidth: '800px',
                        maxHeight: '80vh',
                        overflow: 'auto',
                        width: '90%'
                    }}>
                        <h3>Select Images ({selectedImages.length}/{gridSize.split('x').reduce((a, b) => a * b, 1)} selected)</h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                            gap: '1rem',
                            marginTop: '1rem'
                        }}>
                            {imageLibrary.map(img => (
                                <div
                                    key={img.id}
                                    onClick={() => handleImageSelect(img)}
                                    style={{
                                        border: selectedImages.includes(img.id)
                                            ? '3px solid var(--color-primary)'
                                            : '1px solid var(--color-border)',
                                        borderRadius: '8px',
                                        padding: '0.5rem',
                                        cursor: 'pointer',
                                        textAlign: 'center',
                                        backgroundColor: selectedImages.includes(img.id)
                                            ? 'var(--color-primary-light)'
                                            : 'white'
                                    }}
                                >
                                    <img
                                        src={img.image}
                                        alt={img.name}
                                        style={{
                                            width: '100%',
                                            height: '80px',
                                            objectFit: 'contain',
                                            marginBottom: '0.5rem'
                                        }}
                                    />
                                    <p style={{ fontSize: '0.8rem', margin: 0 }}>{img.name}</p>
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1.5rem' }}>
                            <button
                                className="btn btn-primary"
                                onClick={handleImportSelected}
                                disabled={selectedImages.length === 0}
                                style={{ flex: 1 }}
                            >
                                Import {selectedImages.length} Cards
                            </button>
                            <button
                                className="btn btn-secondary"
                                onClick={() => {
                                    setShowImageLibrary(false);
                                    setSelectedImages([]);
                                }}
                                style={{ flex: 1 }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Card Grid Editor */}
            <div className="card">
                <h3>Edit Cards</h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gap: '1rem',
                    marginTop: '1rem'
                }}>
                    {Array(rows * cols).fill(null).map((_, index) => {
                        const card = cards[index];
                        return (
                            <CardCell
                                key={index}
                                card={card}
                                isEditing={editingCardIndex === index}
                                onEdit={() => handleCardEdit(index)}
                                onSave={(data) => handleCardSave(index, data)}
                                onDelete={() => handleCardDelete(index)}
                                onCancel={() => setEditingCardIndex(null)}
                            />
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function CardCell({ card, isEditing, onEdit, onSave, onDelete, onCancel }) {
    const [icon, setIcon] = useState(card?.icon || '');
    const [labels, setLabels] = useState(card?.labels || {
        en: card?.labelPrimary || '',
        ta: card?.labelSecondary || '',
        hi: '',
        te: ''
    });
    const [audioText, setAudioText] = useState(card?.audioText || '');

    useEffect(() => {
        if (card) {
            setIcon(card.icon || '');
            // Support both old and new format
            if (card.labels) {
                setLabels(card.labels);
            } else {
                setLabels({
                    en: card.labelPrimary || '',
                    ta: card.labelSecondary || '',
                    hi: '',
                    te: ''
                });
            }
            setAudioText(card.audioText || '');
        }
    }, [card]);

    const handleTranslate = async () => {
        const { getAllTranslations } = await import('../../lib/translations');
        const englishLabel = labels.en;

        if (!englishLabel) {
            alert('Please enter an English label first');
            return;
        }

        const translations = getAllTranslations(englishLabel);

        if (translations) {
            setLabels({
                en: englishLabel,
                ta: translations.ta || '',
                hi: translations.hi || '',
                te: translations.te || ''
            });
        } else {
            alert(`No translation found for "${englishLabel}". You can add it manually.`);
        }
    };

    const handleSaveCard = () => {
        onSave({
            icon,
            labels,
            labelPrimary: labels.en, // Backward compatibility
            labelSecondary: labels.ta, // Backward compatibility
            audioText: audioText || labels.en,
            image: card?.image
        });
    };

    if (isEditing) {
        return (
            <div style={{
                border: '2px solid var(--color-primary)',
                borderRadius: '8px',
                padding: '1rem',
                backgroundColor: 'white',
                maxHeight: '400px',
                overflowY: 'auto'
            }}>
                <input
                    placeholder="Icon (emoji)"
                    value={icon}
                    onChange={e => setIcon(e.target.value)}
                    style={{ width: '100%', marginBottom: '0.5rem', padding: '0.25rem', fontSize: '2rem', textAlign: 'center' }}
                />

                <div style={{ marginBottom: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
                        English
                    </label>
                    <input
                        placeholder="English label"
                        value={labels.en}
                        onChange={async (e) => {
                            const newEn = e.target.value;
                            setLabels(prev => ({ ...prev, en: newEn }));

                            // Auto-populate other languages if they are empty
                            if (newEn.length > 2) {
                                const { getAllTranslations } = await import('../../lib/translations');
                                const translations = getAllTranslations(newEn);
                                if (translations) {
                                    setLabels(prev => ({
                                        ...prev,
                                        en: newEn,
                                        ta: prev.ta || translations.ta || '',
                                        hi: prev.hi || translations.hi || '',
                                        te: prev.te || translations.te || ''
                                    }));
                                }
                            }
                        }}
                        style={{ width: '100%', padding: '0.25rem' }}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.5rem' }}>
                    <button
                        className="btn btn-secondary"
                        onClick={handleTranslate}
                        style={{ fontSize: '0.7em', padding: '0.2rem 0.5rem' }}
                        title="Force translate all fields"
                    >
                        ↻ Re-Translate
                    </button>
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
                        தமிழ் (Tamil)
                    </label>
                    <input
                        placeholder="Tamil translation"
                        value={labels.ta}
                        onChange={e => setLabels({ ...labels, ta: e.target.value })}
                        style={{ width: '100%', padding: '0.25rem' }}
                    />
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
                        हिन्दी (Hindi)
                    </label>
                    <input
                        placeholder="Hindi translation"
                        value={labels.hi}
                        onChange={e => setLabels({ ...labels, hi: e.target.value })}
                        style={{ width: '100%', padding: '0.25rem' }}
                    />
                </div>

                <div style={{ marginBottom: '0.5rem' }}>
                    <label style={{ fontSize: '0.75rem', color: '#666', display: 'block', marginBottom: '0.25rem' }}>
                        తెలుగు (Telugu)
                    </label>
                    <input
                        placeholder="Telugu translation"
                        value={labels.te}
                        onChange={e => setLabels({ ...labels, te: e.target.value })}
                        style={{ width: '100%', padding: '0.25rem' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                    <button
                        className="btn btn-primary"
                        onClick={handleSaveCard}
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.25rem' }}
                    >
                        Save
                    </button>
                    <button
                        className="btn btn-secondary"
                        onClick={onCancel}
                        style={{ flex: 1, fontSize: '0.8rem', padding: '0.25rem' }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        );
    }

    if (!card) {
        return (
            <div
                onClick={onEdit}
                style={{
                    aspectRatio: '1',
                    border: '2px dashed var(--color-border)',
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    backgroundColor: '#f9f9f9'
                }}
            >
                <span style={{ fontSize: '2rem', color: '#ccc' }}>+</span>
            </div>
        );
    }

    // Display card - show English + one other language if available
    const displayLabel = card.labels?.en || card.labelPrimary;
    const secondaryLabel = card.labels?.ta || card.labelSecondary;

    return (
        <div
            onClick={onEdit}
            style={{
                aspectRatio: '1',
                border: '2px solid var(--color-border)',
                borderRadius: '8px',
                padding: '0.5rem',
                cursor: 'pointer',
                backgroundColor: 'white',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.25rem'
            }}
        >
            {card.image ? (
                <img
                    src={card.image}
                    alt={displayLabel}
                    style={{ width: '100%', height: '60px', objectFit: 'contain' }}
                />
            ) : (
                <div style={{ fontSize: '2rem' }}>{card.icon}</div>
            )}
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', textAlign: 'center' }}>{displayLabel}</div>
            {secondaryLabel && (
                <div style={{ fontSize: '0.7rem', color: '#666', textAlign: 'center' }}>{secondaryLabel}</div>
            )}
        </div>
    );
}
