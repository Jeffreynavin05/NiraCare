export const fetchGoogleAudio = async (text, lang) => {
    const apiKey = import.meta.env.VITE_GOOGLE_CLOUD_API_KEY;

    if (!apiKey || apiKey === 'PLACE_YOUR_KEY_HERE') {
        throw new Error('Google Cloud API Key not configured');
    }

    // Map internal language codes to Google Voice names
    // Prioritize WaveNet or appropriate Standard voices.
    // 'ta' -> Tamil, 'hi' -> Hindi, 'te' -> Telugu
    const voiceMap = {
        'ta': { languageCode: 'ta-IN', name: 'ta-IN-Standard-B' }, // Male
        'hi': { languageCode: 'hi-IN', name: 'hi-IN-Standard-B' }, // Male
        'te': { languageCode: 'te-IN', name: 'te-IN-Standard-B' }, // Male
        'en': { languageCode: 'en-GB', name: 'en-GB-Standard-A' }  // Female
    };

    const voiceConfig = voiceMap[lang] || voiceMap['en'];

    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${apiKey}`;

    const requestBody = {
        input: { text: text },
        voice: {
            languageCode: voiceConfig.languageCode,
            name: voiceConfig.name
        },
        audioConfig: {
            audioEncoding: 'MP3',
            speakingRate: 0.9,
            pitch: 0.0
        }
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error?.message || 'Google TTS request failed');
        }

        const data = await response.json();
        return data.audioContent; // Base64 string
    } catch (error) {
        console.error('Google TTS Error:', error);
        throw error;
    }
};
