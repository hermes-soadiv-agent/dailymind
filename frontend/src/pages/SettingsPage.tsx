import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { ArrowLeft, Trash2, Download, Moon, Bell } from 'lucide-react';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, updateUser, logout, exportData, deleteAllData } = useStore();
  const [name, setName] = useState(user?.name || '');
  const [reminderEnabled, setReminderEnabled] = useState(user?.reminderEnabled || false);
  const [reminderTime, setReminderTime] = useState(user?.reminderTime || '09:00');
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateUser({ name, reminderEnabled, reminderTime });
    } finally {
      setSaving(false);
    }
  };

  const handleExport = async () => {
    const data = await exportData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dailymind-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete all your data? This cannot be undone.')) return;
    await deleteAllData();
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8B8680]" />
        </button>
        <h1 className="text-lg font-medium">Settings</h1>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-4">
        <h2 className="text-sm font-medium text-[#8B8680] mb-4">Profile</h2>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-[#8B8680] mb-1 block">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#E8E0D5] text-sm focus:outline-none focus:ring-2 focus:ring-[#9B8EA8]"
            />
          </div>
          <div>
            <label className="text-xs text-[#8B8680] mb-1 block">Email</label>
            <p className="text-sm text-[#2D2A26]">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Reminders */}
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-4">
        <h2 className="text-sm font-medium text-[#8B8680] mb-4">Daily Reminder</h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#8B8680]" />
            <span className="text-sm">Reminder</span>
          </div>
          <button
            onClick={() => setReminderEnabled(!reminderEnabled)}
            className={`w-12 h-6 rounded-full transition-colors ${
              reminderEnabled ? 'bg-[#9B8EA8]' : 'bg-[#E8E0D5]'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
              reminderEnabled ? 'translate-x-6' : 'translate-x-0.5'
            }`} />
          </button>
        </div>
        {reminderEnabled && (
          <div className="mt-3">
            <label className="text-xs text-[#8B8680] mb-1 block">Time</label>
            <input
              type="time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="px-3 py-2 bg-[#FAF8F5] rounded-xl border border-[#E8E0D5] text-sm focus:outline-none focus:ring-2 focus:ring-[#9B8EA8]"
            />
          </div>
        )}
      </div>

      {/* Appearance */}
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-4">
        <h2 className="text-sm font-medium text-[#8B8680] mb-4">Appearance</h2>
        <div className="flex gap-2">
          {(['light', 'dark', 'system'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
                theme === t ? 'bg-[#9B8EA8] text-white' : 'bg-[#F5F0E8] text-[#8B8680]'
              }`}
            >
              {t === 'light' && '☀️ '}
              {t === 'dark' && '🌙 '}
              {t === 'system' && '💻 '}
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Data */}
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-4">
        <h2 className="text-sm font-medium text-[#8B8680] mb-4">Your Data</h2>
        <div className="space-y-3">
          <button
            onClick={handleExport}
            className="w-full flex items-center gap-3 p-3 bg-[#F5F0E8] rounded-xl text-sm hover:bg-[#E8E0D5] transition-colors"
          >
            <Download className="w-4 h-4 text-[#9B8EA8]" />
            Export all data as JSON
          </button>
          <button
            onClick={handleDelete}
            className="w-full flex items-center gap-3 p-3 bg-red-50 rounded-xl text-sm text-red-600 hover:bg-red-100 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete all data
          </button>
        </div>
      </div>

      {/* Save */}
      <button
        onClick={handleSave}
        disabled={saving}
        className="w-full py-3 bg-[#9B8EA8] text-white rounded-2xl font-medium hover:bg-[#8B7A96] disabled:opacity-50 transition-colors"
      >
        {saving ? 'Saving...' : 'Save Changes'}
      </button>

      {/* Logout */}
      <button
        onClick={logout}
        className="w-full py-3 mt-2 text-[#8B8680] text-sm hover:text-[#2D2A26] transition-colors"
      >
        Sign out
      </button>
    </div>
  );
}
