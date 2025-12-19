import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { dbRequest } from '../../lib/db';
import { Upload, FolderOpen } from 'lucide-react';

export default function AACBulkImport() {
    const navigate = useNavigate();
    const [importing, setImporting] = useState(false);
    const [boardName, setBoardName] = useState('');
    const [category, setCategory] = useState('Objects');
    const [gridSize, setGridSize] = useState('3x3');
    const [previewCards, setPreviewCards] = useState([]);

    const handleFolderSelect = async (e) => {
        const files = Array.from(e.target.files);
        const imageFiles = files.filter(f => f.type.startsWith('image/'));

        const cards = await Promise.all(
            imageFiles.map(async (file, index) => {
                // Get filename without extension
                const name = file.name.replace(/\.(webp|png|jpg|jpeg)$/i, '');

                // Convert to base64 for storage
                const base64 = await fileToBase64(file);

                return {
                    id: index + 1,
                    icon: '', // No emoji, using image
                    labelPrimary: capitalizeWords(name.replace(/_/g, ' ')),
                    labelSecondary: '', // Empty, therapist will add Tamil
                    audioText: capitalizeWords(name.replace(/_/g, ' ')),
                    image: base64
                };
            })
        );

        setPreviewCards(cards);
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

    const handleImport = async () => {
        if (!boardName || previewCards.length === 0) {
            alert('Please enter a board name and select images');
            return;
        }

        setImporting(true);
        try {
            await dbRequest.addAACBoard({
                name: boardName,
                category,
                gridSize,
                cards: previewCards
            });

            alert(`Successfully imported ${previewCards.length} cards!`);
            navigate('/therapist/aac-boards');
        } catch (error) {
            console.error('Import failed:', error);
            alert('Import failed. Please try again.');
        } finally {
            setImporting(false);
        }
    };

    return (
        <div>
            <h1 style={{ color: 'var(--color-indigo)', marginBottom: '2rem' }}>
                Bulk Import AAC Cards
            </h1>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>Board Settings</h3>
                <div className="flex flex-col gap-md" style={{ marginTop: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                            Board Name
                        </label>
                        <input
                            className="input"
                            value={boardName}
                            onChange={e => setBoardName(e.target.value)}
                            placeholder="e.g., Common Objects"
                            style={{ width: '100%', padding: '0.5rem' }}
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                            Category
                        </label>
                        <select
                            className="input"
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            style={{ width: '100%', padding: '0.5rem' }}
                        >
                            <option value="Objects">Objects</option>
                            <option value="Food">Food</option>
                            <option value="Animals">Animals</option>
                            <option value="Actions">Actions</option>
                            <option value="Custom">Custom</option>
                        </select>
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.9rem' }}>
                            Grid Size
                        </label>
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
                </div>
            </div>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <h3>Select Image Folder</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
                    Select all images from your folder (e.g., Downloads/pillofile/pillofile/output/thumbnails/)
                </p>
                <label className="btn btn-primary" style={{ cursor: 'pointer', display: 'inline-block' }}>
                    <FolderOpen size={18} style={{ marginRight: '5px' }} />
                    Choose Images
                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleFolderSelect}
                        style={{ display: 'none' }}
                        webkitdirectory=""
                        directory=""
                    />
                </label>
            </div>

            {previewCards.length > 0 && (
                <>
                    <div className="card" style={{ marginBottom: '2rem' }}>
                        <h3>Preview ({previewCards.length} cards)</h3>
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
                            gap: '1rem',
                            marginTop: '1rem',
                            maxHeight: '400px',
                            overflowY: 'auto'
                        }}>
                            {previewCards.slice(0, 20).map(card => (
                                <div key={card.id} style={{
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '8px',
                                    padding: '0.5rem',
                                    textAlign: 'center'
                                }}>
                                    {card.image && (
                                        <img
                                            src={card.image}
                                            alt={card.labelPrimary}
                                            style={{
                                                width: '100%',
                                                height: '80px',
                                                objectFit: 'contain',
                                                marginBottom: '0.5rem'
                                            }}
                                        />
                                    )}
                                    <p style={{ fontSize: '0.8rem', margin: 0 }}>
                                        {card.labelPrimary}
                                    </p>
                                </div>
                            ))}
                        </div>
                        {previewCards.length > 20 && (
                            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem' }}>
                                Showing first 20 of {previewCards.length} cards
                            </p>
                        )}
                    </div>

                    <button
                        className="btn btn-primary"
                        onClick={handleImport}
                        disabled={importing}
                        style={{ fontSize: '1rem', padding: '0.75rem 2rem' }}
                    >
                        <Upload size={18} style={{ marginRight: '5px' }} />
                        {importing ? 'Importing...' : `Import ${previewCards.length} Cards`}
                    </button>
                </>
            )}
        </div>
    );
}
