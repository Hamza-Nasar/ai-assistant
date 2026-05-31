'use client';

import { Mail, Star, ExternalLink, Sparkles } from 'lucide-react';

export default function EmailList({ emails }) {
  if (emails.length === 0) {
    return (
      <div className="p-10 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <p className="text-gray-400 font-medium">No important emails yet. Try syncing!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {emails.map((email) => (
        <div
          key={email._id}
          className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 relative overflow-hidden group"
        >
          {email.processed && email.summary && (
            <div className="absolute top-0 right-0 pt-1 pr-1">
              <div className="p-1 bg-yellow-400 rounded-bl-xl text-white shadow-sm shimmer">
                <Sparkles size={12} />
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1.5">
              <Mail size={12} />
              {new Date(email.receivedAt).toLocaleDateString()}
            </span>
            {email.importance > 0 && (
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
            )}
          </div>

          <h3 className="font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors truncate">
            {email.subject}
          </h3>
          <p className="text-xs font-semibold text-gray-500 mb-2 truncate">
            From: {email.from}
          </p>

          <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-50 relative">
            <p className="text-sm text-gray-600 leading-relaxed italic">
              {email.summary || email.snippet}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
