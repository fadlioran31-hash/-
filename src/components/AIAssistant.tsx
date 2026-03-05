import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, MessageSquare, Volume2, Loader2 } from 'lucide-react';
import { GoogleGenAI, Modality } from "@google/genai";

const AIAssistant: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [isListening, setIsListening] = useState(false);

  const startSession = async () => {
    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });
      
      const session = await ai.live.connect({
        model: "gemini-2.5-flash-native-audio-preview-09-2025",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "أنت مساعد ذكي متخصص في أحكام الزكاة بناءً على المنهج الدراسي الجزائري للسنة الثانية ثانوي. أجب على أسئلة المستخدمين بدقة ووضوح وباللغة العربية.",
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            setIsListening(true);
            startAudioCapture();
          },
          onmessage: async (message) => {
            if (message.serverContent?.modelTurn?.parts[0]?.inlineData?.data) {
              const base64Audio = message.serverContent.modelTurn.parts[0].inlineData.data;
              playAudio(base64Audio);
            }
            if (message.serverContent?.modelTurn?.parts[0]?.text) {
              setTranscript(prev => [...prev, `المساعد: ${message.serverContent?.modelTurn?.parts[0]?.text}`]);
            }
          },
          onclose: () => {
            setIsConnected(false);
            setIsListening(false);
          },
          onerror: (err) => {
            console.error("Live API Error:", err);
            setIsConnecting(false);
          }
        }
      });
      sessionRef.current = session;
    } catch (error) {
      console.error("Failed to connect to Live API:", error);
      setIsConnecting(false);
    }
  };

  const startAudioCapture = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext({ sampleRate: 16000 });
      const source = audioContextRef.current.createMediaStreamSource(stream);
      const processor = audioContextRef.current.createScriptProcessor(4096, 1, 1);

      source.connect(processor);
      processor.connect(audioContextRef.current.destination);

      processor.onaudioprocess = (e) => {
        if (!isListening || !sessionRef.current) return;
        const inputData = e.inputBuffer.getChannelData(0);
        const pcmData = floatTo16BitPCM(inputData);
        const base64Data = btoa(String.fromCharCode(...new Uint8Array(pcmData.buffer)));
        sessionRef.current.sendRealtimeInput({
          media: { data: base64Data, mimeType: 'audio/pcm;rate=16000' }
        });
      };
    } catch (err) {
      console.error("Error capturing audio:", err);
    }
  };

  const floatTo16BitPCM = (input: Float32Array) => {
    const output = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const s = Math.max(-1, Math.min(1, input[i]));
      output[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
    }
    return output;
  };

  const playAudio = async (base64Data: string) => {
    if (!audioContextRef.current) return;
    const binaryString = atob(base64Data);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const audioBuffer = await audioContextRef.current.decodeAudioData(bytes.buffer);
    const source = audioContextRef.current.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(audioContextRef.current.destination);
    source.start();
  };

  const stopSession = () => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsConnected(false);
    setIsListening(false);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 text-right" dir="rtl">
      <div className="bg-white rounded-3xl shadow-xl p-8 border border-emerald-50">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-emerald-500 animate-pulse' : 'bg-gray-300'}`} />
            <h2 className="text-xl font-serif text-emerald-900">المساعد الصوتي للزكاة</h2>
          </div>
          <button
            onClick={isConnected ? stopSession : startSession}
            disabled={isConnecting}
            className={`p-4 rounded-full transition-all ${isConnected ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-emerald-100 text-emerald-600 hover:bg-emerald-200'}`}
          >
            {isConnecting ? <Loader2 className="w-6 h-6 animate-spin" /> : isConnected ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
        </div>

        <div className="space-y-4 mb-8 h-64 overflow-y-auto p-4 bg-gray-50 rounded-2xl border border-gray-100">
          {transcript.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <MessageSquare className="w-12 h-12 mb-2 opacity-20" />
              <p>ابدأ المحادثة للسؤال عن أحكام الزكاة</p>
            </div>
          ) : (
            transcript.map((line, i) => (
              <div key={i} className={`p-3 rounded-xl ${line.startsWith('المساعد') ? 'bg-emerald-100 text-emerald-900 ml-8' : 'bg-white text-gray-800 mr-8 shadow-sm'}`}>
                {line}
              </div>
            ))
          )}
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500 bg-emerald-50 p-4 rounded-xl">
          <Volume2 className="w-5 h-5 text-emerald-600" />
          <p>يمكنك السؤال عن: نصاب الذهب، زكاة الأنعام، أو مصارف الزكاة الثمانية.</p>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;
