import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import QuestionCard from '../components/QuestionCard';
import RecordButton from '../components/RecordButton';
import MoodSelector from '../components/MoodSelector';
import WaveformVisualizer from '../components/WaveformVisualizer';
import { ArrowLeft, Send } from 'lucide-react';
import Confetti from '../components/Confetti';
import { useEffect } from 'react';

export default function RecordPage() {
  const navigate = useNavigate();
  const { currentQuestion, todayReflection, createReflection, updateReflection, showConfetti } = useStore();
  const [text, setText] = useState(todayReflection?.answerText || '');
  const [mode, setMode] = useState<'text' | 'voice'>(todayReflection?.answerAudioUrl ? 'voice' : 'text');
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [mood, setMood] = useState(todayReflection?.mood || 3);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!currentQuestion) {
      navigate('/');
    }
  }, [currentQuestion, navigate]);

  const handleSave = async () => {
    if (!text.trim() && !audioBlob) return;
    setSaving(true);
    try {
      if (todayReflection) {
        await updateReflection(todayReflection.id, { answerText: text, mood });
      } else {
        await createReflection({
          questionId: currentQuestion!.id,
          questionText: currentQuestion!.text,
          answerText: text,
          mood,
        });
      }
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/');
      }, 2000);
    } catch (e) {
      console.error('Failed to save:', e);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen">
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8B8680]" />
        </button>
        <h1 className="text-lg font-medium">Your reflection</h1>
      </div>

      {/* Question */}
      {currentQuestion && (
        <QuestionCard question={currentQuestion} />
      )}

      {/* Mode Toggle */}
      <div className="flex gap-2 mt-6 mb-4">
        <button
          onClick={() => setMode('text')}
          className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
            mode === 'text'
              ? 'bg-[#9B8EA8] text-white'
              : 'bg-[#F5F0E8] text-[#8B8680]'
          }`}
        >
          📝 Text
        </button>
        <button
          onClick={() => setMode('voice')}
          className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
            mode === 'voice'
              ? 'bg-[#9B8EA8] text-white'
              : 'bg-[#F5F0E8] text-[#8B8680]'
          }`}
        >
          🎤 Voice
        </button>
      </div>

      {/* Input Area */}
      {mode === 'text' ? (
        <div className="mt-4">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value.slice(0, 500))}
            placeholder="Write freely..."
            className="w-full h-48 p-4 bg-white rounded-2xl border border-[#E8E0D5] resize-none text-[#2D2A26] placeholder-[#8B8680] focus:outline-none focus:ring-2 focus:ring-[#9B8EA8] focus:border-transparent"
          />
          <p className="text-right text-xs text-[#8B8680] mt-1">{text.length}/500</p>
        </div>
      ) : (
        <div className="mt-4 flex flex-col items-center">
          <RecordButton onRecordingComplete={setAudioBlob} />
          {audioBlob && (
            <div className="mt-4 w-full">
              <WaveformVisualizer audioBlob={audioBlob} />
              <p className="text-center text-sm text-[#8B8680] mt-2">Recording ready</p>
            </div>
          )}
        </div>
      )}

      {/* Mood Selector */}
      <div className="mt-6">
        <p className="text-sm text-[#8B8680] mb-3">How are you feeling?</p>
        <MoodSelector value={mood} onChange={setMood} />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        disabled={saving || (!text.trim() && !audioBlob)}
        className="w-full mt-6 py-4 bg-[#9B8EA8] text-white rounded-2xl font-medium flex items-center justify-center gap-2 hover:bg-[#8B7A96] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {saving ? (
          <span className="animate-pulse">Saving...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Save Reflection
          </>
        )}
      </button>

      {/* Success Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-[#FAF8F5]/90 flex items-center justify-center z-50">
          <div className="text-center">
            <div className="text-6xl mb-4">✨</div>
            <p className="text-xl font-medium text-[#2D2A26]">Reflection saved</p>
          </div>
        </div>
      )}
    </div>
  );
}
