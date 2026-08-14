import { useState, useEffect } from 'react';
import { db } from '@/lib/db';
import { Announcement } from '@/lib/types';
import { X, Sparkles } from 'lucide-react';

export function AnnouncementBar() {
  const [announcement, setAnnouncement] = useState<Announcement>(db.getAnnouncement());
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleDbChange = () => setAnnouncement(db.getAnnouncement());
    window.addEventListener('arbab_db_change', handleDbChange);
    return () => window.removeEventListener('arbab_db_change', handleDbChange);
  }, []);

  if (!announcement.active || dismissed) return null;

  return (
    <div className="relative z-50 bg-[hsl(var(--accent))] px-4 py-2 text-center text-[hsl(var(--background))]">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 font-mono text-[10px] uppercase tracking-[.18em]">
        <Sparkles size={12} className="hidden sm:inline" />
        <span>{announcement.text}</span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 opacity-75 hover:opacity-100"
        aria-label="Dismiss banner"
      >
        <X size={13} />
      </button>
    </div>
  );
}
