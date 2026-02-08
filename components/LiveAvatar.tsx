
import React, { useState, useRef, useCallback } from 'react';
import { Mic, MicOff, Volume2, Waves } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { SYSTEM_INSTRUCTION } from '../constants';

// Helper for Base64 encoding/decoding as required by standard
const encode = (bytes: Uint8Array) => {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

const decode = (base64: string) => {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
};

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const LiveAvatar: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const startSession = async () => {
    try {
      setError(null);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsActive(true);
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            const audioData = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (audioData) {
              setIsSpeaking(true);
              const nextStartTime = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const buffer = await decodeAudioData(decode(audioData), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = buffer;
              source.connect(outputCtx.destination);
              source.addEventListener('ended', () => {
                sourcesRef.current.delete(source);
                if (sourcesRef.current.size === 0) setIsSpeaking(false);
              });
              source.start(nextStartTime);
              nextStartTimeRef.current = nextStartTime + buffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              for (const s of sourcesRef.current) s.stop();
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
              setIsSpeaking(false);
            }
          },
          onerror: (e) => {
            console.error('Live API Error:', e);
            setError('Connection error. Please check your API key.');
            stopSession();
          },
          onclose: () => {
            setIsActive(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
          },
          systemInstruction: SYSTEM_INSTRUCTION
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err: any) {
      setError('Permission denied or connection failed.');
      console.error(err);
    }
  };

  const stopSession = () => {
    if (sessionRef.current) {
      // Typically session.close() would be called here if the SDK provided it
      setIsActive(false);
      setIsSpeaking(false);
      window.location.reload(); // Hard reset to clear audio contexts and streams easily
    }
  };

  return (
    <div className="mt-12 p-8 bg-gray-900/50 border border-gray-800 rounded-3xl text-center max-w-2xl mx-auto backdrop-blur-sm">
      <div className="mb-6 flex justify-center">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
          isActive 
            ? 'bg-blue-600 shadow-[0_0_40px_rgba(37,99,235,0.4)]' 
            : 'bg-gray-800'
        }`}>
          {isActive ? (
            isSpeaking ? <Waves className="text-white animate-pulse" size={32} /> : <Volume2 className="text-white" size={32} />
          ) : (
            <MicOff className="text-gray-500" size={32} />
          )}
        </div>
      </div>
      
      <h3 className="text-2xl font-bold mb-2">Voice Interview</h3>
      <p className="text-gray-400 mb-8">Click below to start a real-time voice conversation with Shamim's Virtual Twin.</p>
      
      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
      
      <button 
        onClick={isActive ? stopSession : startSession}
        className={`px-10 py-4 rounded-2xl font-bold flex items-center gap-3 mx-auto transition-all ${
          isActive 
            ? 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white' 
            : 'bg-blue-600 text-white hover:bg-blue-500'
        }`}
      >
        {isActive ? <><MicOff size={20} /> End Interview</> : <><Mic size={20} /> Start Talking</>}
      </button>

      {isActive && (
        <div className="mt-6 text-xs text-blue-400 font-mono animate-pulse uppercase tracking-[0.2em]">
          Listening to your input...
        </div>
      )}
    </div>
  );
};

export default LiveAvatar;
