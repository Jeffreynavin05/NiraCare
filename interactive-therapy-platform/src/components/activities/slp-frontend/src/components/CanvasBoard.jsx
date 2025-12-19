import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { fabric } from 'fabric';
import { Box } from '@mui/material';
import { speakText } from '../utils/speakText';

const CanvasBoard = forwardRef(({ onDrop, activeLanguage = 'en', readOnly = false, initialBoardState = [] }, ref) => {
    const canvasRef = useRef(null);
    const wrapperRef = useRef(null);
    const [fabricCanvas, setFabricCanvas] = useState(null);
    const [gridSlots, setGridSlots] = useState([]);

    // Expose method to get board state
    useImperativeHandle(ref, () => ({
        getBoardState: () => {
            if (!fabricCanvas) return [];
            const groups = fabricCanvas.getObjects('group');
            // Map groups to a simplified format
            return groups.map(g => ({
                id: g.data?.id,
                labelEnglish: g.data?.labelEnglish,
                labelNative: g.data?.labelNative,
                image: g.data?.image, // Note: storing the source URL/data
                left: g.left,
                top: g.top,
                data: g.data, // Keep full data
                // Find which slot it is in
                slotIndex: gridSlots.findIndex(slot =>
                    Math.abs(slot.centerX - g.left) < 10 && Math.abs(slot.centerY - g.top) < 10
                )
            })).filter(item => item.slotIndex !== -1);
        }
    }));

    // Constants for 3x3 Grid
    const GRID_ROWS = 3;
    const GRID_COLS = 3;

    // Load initial state if provided
    useEffect(() => {
        if (fabricCanvas && initialBoardState && initialBoardState.length > 0 && gridSlots.length > 0) {
            console.log("CanvasBoard: Loading initial state", initialBoardState);
            // Clear existing groups first
            const existing = fabricCanvas.getObjects('group');
            existing.forEach(obj => fabricCanvas.remove(obj));

            initialBoardState.forEach(item => {
                if (item.slotIndex !== undefined && gridSlots[item.slotIndex]) {
                    const slot = gridSlots[item.slotIndex];
                    // Use the full data object if available, or item itself
                    addCardToSlot(item.data || item, slot);
                }
            });
        }
    }, [fabricCanvas, initialBoardState, gridSlots]);

    // Initialize Fabric Canvas
    useEffect(() => {
        if (!wrapperRef.current) return;

        // Create canvas
        const canvas = new fabric.Canvas(canvasRef.current, {
            backgroundColor: '#f0f2f5',
            selection: false, // Disable group selection for now to enforce slot interactions
            height: wrapperRef.current.clientHeight,
            width: wrapperRef.current.clientWidth,
            hoverCursor: readOnly ? 'pointer' : 'move'
        });

        setFabricCanvas(canvas);

        // Initial Grid Draw
        drawGrid(canvas);

        // Resize observer
        const resizeObserver = new ResizeObserver(() => {
            if (wrapperRef.current) {
                canvas.setDimensions({
                    width: wrapperRef.current.clientWidth,
                    height: wrapperRef.current.clientHeight
                });
                drawGrid(canvas); // Redraw grid on resize
                canvas.renderAll();
            }
        });
        resizeObserver.observe(wrapperRef.current);

        return () => {
            canvas.dispose();
            resizeObserver.disconnect();
        };
    }, []);

    // Update readOnly state dynamically
    useEffect(() => {
        if (!fabricCanvas) return;
        fabricCanvas.hoverCursor = readOnly ? 'pointer' : 'move';
        const objects = fabricCanvas.getObjects('group');
        objects.forEach(obj => {
            obj.selectable = !readOnly;
            obj.lockMovementX = !!readOnly;
            obj.lockMovementY = !!readOnly;
            obj.evented = true; // Always allow clicks
        });
        fabricCanvas.renderAll();
    }, [readOnly, fabricCanvas]);

    // Function to draw the 3x3 grid
    const drawGrid = (canvas) => {
        if (!canvas) return;

        const objects = canvas.getObjects('group'); // Keep existing cards
        canvas.clear();
        canvas.setBackgroundColor('#f0f2f5', canvas.renderAll.bind(canvas));

        const width = canvas.getWidth();
        const height = canvas.getHeight();
        const cellWidth = width / GRID_COLS;
        const cellHeight = height / GRID_ROWS;

        // Draw Slots
        const newSlots = [];
        for (let r = 0; r < GRID_ROWS; r++) {
            for (let c = 0; c < GRID_COLS; c++) {
                const left = c * cellWidth;
                const top = r * cellHeight;

                // Visual Slot
                const rect = new fabric.Rect({
                    left: left,
                    top: top,
                    width: cellWidth,
                    height: cellHeight,
                    fill: 'white',
                    stroke: '#e0e0e0',
                    strokeWidth: 2,
                    selectable: false,
                    evented: false,
                });
                canvas.add(rect);

                // Store slot center for snapping
                newSlots.push({
                    index: r * GRID_COLS + c,
                    centerX: left + cellWidth / 2,
                    centerY: top + cellHeight / 2,
                    width: cellWidth,
                    height: cellHeight,
                    left: left,
                    top: top
                });
            }
        }
        setGridSlots(newSlots);

        // Restore objects
        objects.forEach(obj => canvas.add(obj));
    };


    // Handle Drop
    const handleDrop = async (e) => {
        e.preventDefault();
        if (readOnly) return;
        if (!fabricCanvas) return;

        const cardDataString = e.dataTransfer.getData('application/json');
        if (!cardDataString) return;

        const cardData = JSON.parse(cardDataString);
        const { offsetX, offsetY } = e.nativeEvent;

        // Find closest slot
        const targetSlot = findClosestSlot(offsetX, offsetY);

        if (targetSlot) {
            // Remove object currently in this slot if any (Limit 1 per slot)
            removeObjectInSlot(targetSlot);

            // Add new card snapped to slot
            addCardToSlot(cardData, targetSlot);
            if (onDrop) onDrop(cardData);
        }
    };

    const findClosestSlot = (x, y) => {
        // Simple hit detection
        return gridSlots.find(slot =>
            x >= slot.left && x <= slot.left + slot.width &&
            y >= slot.top && y <= slot.top + slot.height
        );
    };

    const removeObjectInSlot = (slot) => {
        const objects = fabricCanvas.getObjects('group');
        objects.forEach(obj => {
            // Check if object center is effectively in this slot
            if (Math.abs(obj.left - slot.centerX) < 1 && Math.abs(obj.top - slot.centerY) < 1) {
                fabricCanvas.remove(obj);
            }
        });
    };

    const addCardToSlot = (card, slot) => {
        // Generate SVG Placeholder
        const placeholderColor = '#e0e0e0';
        const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150" viewBox="0 0 150 150">
          <rect width="150" height="150" fill="${placeholderColor}" stroke="#999" stroke-width="2"/>
          <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="20" fill="#666">${card.labelEnglish?.substring(0, 8) || 'Sym'}</text>
        </svg>`;
        const dataUrl = `data:image/svg+xml;base64,${btoa(svgString)}`;

        const imageUrl = card.image || dataUrl;

        fabric.Image.fromURL(imageUrl, (img) => {
            if (!img) return;

            // Fit image within slot with padding
            const padding = 20;
            const maxImgWidth = slot.width - padding;
            const maxImgHeight = slot.height * 0.6; // Image takes top 60%

            img.scaleToWidth(Math.min(maxImgWidth, 150)); // Cap max size

            // Bilingual Text
            const textEnglish = new fabric.Text(card.labelEnglish || '', {
                fontSize: 18,
                fontFamily: 'Open Sans',
                fontWeight: 'bold',
                originX: 'center',
                top: img.getScaledHeight() + 5,
                left: img.getScaledWidth() / 2,
                fill: '#333'
            });

            const textNative = new fabric.Text(card.labelNative || '', {
                fontSize: 16,
                fontFamily: 'Open Sans', // Fallback font
                originX: 'center',
                top: img.getScaledHeight() + 25, // Below English
                left: img.getScaledWidth() / 2,
                fill: '#666'
            });

            const group = new fabric.Group([img, textEnglish, textNative], {
                left: slot.centerX,
                top: slot.centerY,
                originX: 'center',
                originY: 'center',
                selectable: !readOnly,
                hasControls: false, // Disable resizing by user, fixed size
                lockMovementX: !!readOnly,
                lockMovementY: !!readOnly,
                hoverCursor: 'pointer',
                data: card
            });

            fabricCanvas.add(group);
            fabricCanvas.renderAll();
        }, { crossOrigin: 'anonymous' });
    };

    const handleCanvasClick = (e) => {
        if (!fabricCanvas) return;

        // Use Fabric to find target from native event
        const target = fabricCanvas.findTarget(e.nativeEvent, false);

        let clickedObject = target;

        // Fallback checks if findTarget failed but we are over an object
        if (!clickedObject) {
            const pointer = fabricCanvas.getPointer(e.nativeEvent);
            const objects = fabricCanvas.getObjects().slice().reverse();
            clickedObject = objects.find(obj => {
                if (obj.type !== 'group' || !obj.data) return false; // Only care about our cards
                return obj.containsPoint(pointer);
            });
        }

        if (clickedObject && clickedObject.type === 'group' && clickedObject.data) {
            console.log('CanvasBoard: Card clicked', clickedObject.data);
            const cardData = clickedObject.data;
            const textToSpeak = activeLanguage === 'ta' ? (cardData.labelNative || cardData.labelEnglish) : cardData.labelEnglish;

            speakText(textToSpeak, activeLanguage);

            // Visual feedback
            clickedObject.set('opacity', 0.6);
            fabricCanvas.renderAll();
            setTimeout(() => {
                clickedObject.set('opacity', 1.0);
                fabricCanvas.renderAll();
            }, 200);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        if (!readOnly) e.dataTransfer.dropEffect = 'copy';
    };

    return (
        <Box
            ref={wrapperRef}
            sx={{
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                border: 'none',
                borderRadius: 4,
                position: 'relative',
                backgroundColor: '#f0f2f5',
                zIndex: 1, // Ensure it's not behind something
            }}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={handleCanvasClick}
        >
            <canvas ref={canvasRef} />
        </Box>
    );
});

export default CanvasBoard;
