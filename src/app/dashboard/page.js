'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import SummaryCard from '@/components/SummaryCard';
import TaskList from '@/components/TaskList';
import MeetingList from '@/components/MeetingList';
import EmailList from '@/components/EmailList';
import { 
  CheckCircle, 
  Calendar, 
  Mail, 
  Sparkles, 
  RefreshCw,
  Zap
} from 'lucide-react';

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [tasks, setTasks] = useState([]);
  const [meetings, setMeetings] = useState([]);
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);

  useEffect(() => {
    // fetchData regardless of auth status for development
    fetchData();
  }, [status, router]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [tasksRes, meetingsRes, emailsRes] = await Promise.all([
        fetch('/api/tasks'),
        fetch('/api/meetings'),
        fetch('/api/emails')
      ]);

      const [tasksData, meetingsData, emailsData] = await Promise.all([
        tasksRes.json(),
        meetingsRes.json(),
        emailsRes.json()
      ]);

      setTasks(tasksData);
      setMeetings(meetingsData);
      setEmails(emailsData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    try {
      // Sync Emails and Meetings in parallel
      await Promise.all([
        fetch('/api/emails', { method: 'POST' }),
        fetch('/api/meetings', { method: 'POST' })
      ]);

      // Then trigger AI extraction
      await fetch('/api/tasks/extract', { method: 'POST' });

      // Refresh data
      await fetchData();
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setSyncing(false);
    }
  };

  const handleUpdateTaskStatus = async (taskId, newStatus) => {
    try {
      const res = await fetch(`/api/tasks/${taskId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        setTasks(tasks.map(t => t._id === taskId ? { ...t, status: newStatus } : t));
      }
    } catch (error) {
      console.error('Failed to update task status:', error);
    }
  };

  if (status === 'loading' && !loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
          <p className="text-gray-500 font-medium animate-pulse">Initializing your assistant...</p>
        </div>
      </div>
    );
  }

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const pendingTasks = tasks.length - completedTasks;

  return (
    <div className="min-h-screen bg-gray-50/50 pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto pt-28 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
              Welcome back, <span className="text-blue-600">{(session?.user?.name || 'Guest User').split(' ')[0]}</span>
            </h1>
            <p className="text-gray-500 text-lg">Here's your intelligence brief for today.</p>
          </div>
          
          <button
            onClick={handleSync}
            disabled={syncing}
            className={`flex items-center gap-3 px-6 py-3.5 rounded-2xl font-bold transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 ${
              syncing 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-blue-600 text-white hover:bg-blue-700 hover:-translate-y-0.5'
            }`}
          >
            {syncing ? (
              <RefreshCw className="animate-spin" size={20} />
            ) : (
              <Zap className="fill-white" size={20} />
            )}
            {syncing ? 'Processing Intelligence...' : 'Sync Data & Run AI'}
          </button>
        </div>

        {/* Summary Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <SummaryCard 
            title="Pending Actions" 
            value={pendingTasks} 
            icon={CheckCircle} 
            color="rose"
          />
          <SummaryCard 
            title="Scheduled Meetings" 
            value={meetings.length} 
            icon={Calendar} 
            color="indigo"
          />
          <SummaryCard 
            title="Unread Emails" 
            value={emails.filter(e => !e.processed).length} 
            icon={Mail} 
            color="blue"
          />
          <SummaryCard 
            title="AI Insights" 
            value={emails.filter(e => e.processed).length} 
            icon={Sparkles} 
            color="emerald"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column: Tasks */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                  <CheckCircle className="text-blue-600" size={24} />
                  Intelligence Brief (Tasks)
                </h2>
              </div>
              <TaskList tasks={tasks} onUpdateStatus={handleUpdateTaskStatus} />
            </section>
          </div>

          {/* Right Column: Meetings & Emails */}
          <div className="space-y-10">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                  <Calendar className="text-indigo-600" size={22} />
                  Top Meetings
                </h2>
              </div>
              <MeetingList meetings={meetings} />
            </section>

            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                  <Mail className="text-rose-600" size={22} />
                  Important Emails
                </h2>
              </div>
              <EmailList emails={emails.filter(e => e.importance > 0 || !e.processed).slice(0, 5)} />
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
