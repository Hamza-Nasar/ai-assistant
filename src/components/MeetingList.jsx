'use client';

import { MapPin, Users, CalendarDays } from 'lucide-react';

export default function MeetingList({ meetings }) {
  if (meetings.length === 0) {
    return (
      <div className="p-10 text-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200">
        <p className="text-gray-400 font-medium">Your calendar is clear. Check back later!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {meetings.map((meeting) => (
        <div
          key={meeting._id}
          className="p-5 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
        >
          <div className="flex items-start justify-between gap-4 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0">
                <CalendarDays size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 leading-tight">{meeting.title}</h3>
                <p className="text-sm text-indigo-600 font-medium mt-0.5">
                  {new Date(meeting.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {new Date(meeting.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2 mt-4">
            {meeting.location && (
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <MapPin size={14} className="text-gray-400" />
                <span className="truncate">{meeting.location}</span>
              </div>
            )}
            {meeting.attendees?.length > 0 && (
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Users size={14} className="text-gray-400" />
                <span className="truncate">{meeting.attendees.length} participants</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
