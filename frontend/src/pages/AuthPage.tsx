import { useState } from 'react';
import { useStore } from '../store/useStore';
import { sendMagicLink } from '../api/auth';

export default function AuthPage() {
  const { loginWithMagicLink } = useStore();
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSending(true);
    setError('');
    try {
      await sendMagicLink(email);
      setSent(true);
    } catch (err: any) {
      setError(err.message || 'Failed to send magic link');
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
        <div className="text-center max-w-sm">
          <div className="text-6xl mb-6">✨</div>
          <h1 className="text-2xl font-semibold text-[#2D2A26] mb-2">Check your email</h1>
          <p className="text-[#8B8680] mb-6">
            We sent a magic link to <strong>{email}</strong>. Click it to sign in.
          </p>
          <button
            onClick={() => setSent(false)}
            className="text-sm text-[#9B8EA8] hover:text-[#8B7A96]"
          >
            Use a different email
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-2">🌱</div>
          <h1 className="text-2xl font-semibold text-[#2D2A26]">DailyMind</h1>
          <p className="text-[#8B8680] text-sm mt-1">Your daily mindfulness journal</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 border border-[#E8E0D5]">
          <label className="text-sm text-[#8B8680] mb-2 block">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full px-4 py-3 bg-[#FAF8F5] rounded-xl border border-[#E8E0D5] text-[#2D2A26] placeholder-[#8B8680] focus:outline-none focus:ring-2 focus:ring-[#9B8EA8] mb-4"
          />

          {error && (
            <p className="text-red-500 text-sm mb-4">{error}</p>
          )}

          <button
            type="submit"
            disabled={sending}
            className="w-full py-3 bg-[#9B8EA8] text-white rounded-xl font-medium hover:bg-[#8B7A96] disabled:opacity-50 transition-colors"
          >
            {sending ? 'Sending...' : 'Continue with Email'}
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-xs text-[#8B8680] mt-4">
          No password needed. We'll send you a magic link.
        </p>
      </div>
    </div>
  );
}
