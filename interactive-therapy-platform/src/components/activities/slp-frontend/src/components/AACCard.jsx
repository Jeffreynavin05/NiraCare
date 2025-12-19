import React from 'react';
import { Card, CardActionArea, CardContent, CardMedia, Typography, Box } from '@mui/material';

const AACCard = ({ image, labelEnglish, labelNative, onClick, selected }) => {
    return (
        <Card
            sx={{
                maxWidth: 150,
                m: 1,
                border: selected ? '2px solid #00796B' : '1px solid #e0e0e0',
                transition: 'all 0.2s',
                '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: 3
                }
            }}
        >
            <CardActionArea onClick={onClick}>
                <CardMedia
                    component="img"
                    height="120"
                    image={image || "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNTAiIGhlaWdodD0iMTUwIiB2aWV3Qm94PSIwIDAgMTUwIDE1MCI+PHJlY3Qgd2lkdGg9IjE1MCIgaGVpZ2h0PSIxNTAiIGZpbGw9IiNlMGUwZTAiLz48dGV4dCB4PSI1MCUiIHk91MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIyMCIgZmlsbD0iIzY2NiI+U3ltYm9sPC90ZXh0Pjwvc3ZnPg=="}
                    alt={labelEnglish}
                    sx={{ objectFit: 'contain', p: 1, bgcolor: '#f5f5f5' }}
                />
                <CardContent sx={{ p: 1, textAlign: 'center' }}>
                    <Typography variant="subtitle2" component="div" fontWeight="bold">
                        {labelEnglish}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {labelNative}
                    </Typography>
                </CardContent>
            </CardActionArea>
        </Card>
    );
};

export default AACCard;
