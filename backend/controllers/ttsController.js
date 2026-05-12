import openai from '../config/openai.js';

// @desc    Generate speech from text using OpenAI TTS
// @route   POST /api/tts
// @access  Private (Premium only)
export const generateSpeech = async (req, res) => {
  try {
    const { text, voice = 'alloy' } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Text is required' });
    }

    // Check if user is premium
    if (req.user.plan !== 'premium') {
      return res.status(403).json({ 
        success: false, 
        message: 'Speech response is a premium feature. Please upgrade your plan.' 
      });
    }

    console.log(`Generating TTS for text: "${text.substring(0, 50)}..." with voice: ${voice}`);

    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: voice,
      input: text,
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    
    res.set({
      'Content-Type': 'audio/mpeg',
      'Content-Length': buffer.length,
    });

    res.send(buffer);
  } catch (error) {
    console.error('TTS Error:', error.message);
    res.status(500).json({ success: false, message: 'Failed to generate speech' });
  }
};
