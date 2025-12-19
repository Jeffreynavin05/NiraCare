import React, { useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Button,
    Box,
    Typography
} from '@mui/material';

const AddCardModal = ({ open, onClose, onSave }) => {
    const [labelEnglish, setLabelEnglish] = useState('');
    const [labelNative, setLabelNative] = useState('');
    const [imageFile, setImageFile] = useState(null);
    const [imagePreview, setImagePreview] = useState('');

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        if (labelEnglish && labelNative) {
            onSave({
                labelEnglish,
                labelNative,
                image: imagePreview
            });
            // Reset fields
            setLabelEnglish('');
            setLabelNative('');
            setImageFile(null);
            setImagePreview('');
            onClose();
        }
    };

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Add New AAC Card</DialogTitle>
            <DialogContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
                    <Button
                        variant="outlined"
                        component="label"
                        sx={{ height: 100, display: 'flex', flexDirection: 'column', justifyContent: 'center', border: '2px dashed #ccc' }}
                    >
                        {imagePreview ? (
                            <Box component="img" src={imagePreview} alt="Preview" sx={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                        ) : (
                            <>
                                <Typography>Upload Image</Typography>
                                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                            </>
                        )}
                    </Button>

                    <TextField
                        label="English Label"
                        variant="outlined"
                        fullWidth
                        value={labelEnglish}
                        onChange={(e) => setLabelEnglish(e.target.value)}
                    />
                    <TextField
                        label="Tamil/Hindi Label"
                        variant="outlined"
                        fullWidth
                        value={labelNative}
                        onChange={(e) => setLabelNative(e.target.value)}
                    />
                </Box>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleSave} variant="contained" disabled={!labelEnglish || !labelNative}>
                    Save Card
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default AddCardModal;
