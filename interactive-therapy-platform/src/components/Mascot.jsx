import { useEffect, useRef } from 'react';
import { useMascot } from '../context/MascotContext';
import './Mascot.css'; // We will create this for basic styling

const mascotAssets = {
    WELCOME: { img: '/mascot/hi.png', sound: '/sounds/hi.mp3' },
    HAPPY: { img: '/mascot/happy.png', sound: '/sounds/success.mp3' },
    SAD: { img: '/mascot/sad.png', sound: '/sounds/sad.mp3' },
    ENCOURAGE: { img: '/mascot/encourage.png', sound: '/sounds/try-again.mp3' },
    CONFUSED: { img: '/mascot/confused.png', sound: null },
    IDLE: { img: '/mascot/idle.png', sound: null },
    CELEBRATE: { img: '/mascot/celebrate.png', sound: '/sounds/celebrate.mp3' }
};

export default function Mascot() {
    const { state } = useMascot();
    const asset = mascotAssets[state];
    const audioRef = useRef(null);

    useEffect(() => {
        if (asset?.sound) {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
            const audio = new Audio(asset.sound);
            audioRef.current = audio;
            audio.play().catch(e => console.log("Audio play failed (user interaction needed likely):", e));
        }
    }, [state, asset]);

    if (!asset) return null;

    return (
        <div className="mascot-container" data-state={state}>
            <img src={asset.img} alt={`Mascot ${state}`} className="mascot-image" />
        </div>
    );
}
