'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input, Textarea } from '@/components/ui/Input';

type Tab = 'dashboard' | 'professionals' | 'reviews' | 'joinRequests' | 'designerRequests' | 'email';

interface Stats {
  pendingProfessionals: number;
  approvedProfessionals: number;
  totalReviews: number;
  joinRequests: number;
  designerRequests: number;
  whatsappClicks: number;
}

export default function AdminPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [stats, setStats] = useState<Stats | null>(null);

  const isAdmin = (session?.user as any)?.role === 'admin';

  useEffect(() => {
    if (session && !isAdmin) {
      router.push('/home');
    }
  }, [session, isAdmin, router]);

  useEffect(() => {
    if (isAdmin) fetchStats();
  }, [isAdmin]);

  const fetchStats = async () => {
    const res = await fetch('/api/admin/stats');
    if (res.ok) setStats(await res.json());
  };

  if (!isAdmin) return null;

  const tabs: { key: Tab; label: string }[] = [
    { key: 'dashboard', label: 'דשבורד' },
    { key: 'professionals', label: 'בעלי מקצוע' },
    { key: 'reviews', label: 'ביקורות' },
    { key: 'joinRequests', label: 'בקשות הצטרפות' },
    { key: 'designerRequests', label: 'בקשות מעצבים' },
    { key: 'email', label: 'דיוור' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">פאנל ניהול</h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 bg-white rounded-xl shadow-sm border border-gray-100 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-primary-600 text-white'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'dashboard' && stats && <Dashboard stats={stats} />}
      {activeTab === 'professionals' && <ProfessionalsTab onUpdate={fetchStats} />}
      {activeTab === 'reviews' && <ReviewsTab />}
      {activeTab === 'joinRequests' && <JoinRequestsTab onUpdate={fetchStats} />}
      {activeTab === 'designerRequests' && <DesignerRequestsTab onUpdate={fetchStats} />}
      {activeTab === 'email' && <EmailTab />}
    </div>
  );
}

function Dashboard({ stats }: { stats: Stats }) {
  const statCards = [
    { label: 'ממתינים לאישור', value: stats.pendingProfessionals, color: 'bg-yellow-50 text-yellow-700' },
    { label: 'בעלי מקצוע מאושרים', value: stats.approvedProfessionals, color: 'bg-green-50 text-green-700' },
    { label: 'סה"כ ביקורות', value: stats.totalReviews, color: 'bg-blue-50 text-blue-700' },
    { label: 'בקשות בעלי מקצוע', value: stats.joinRequests, color: 'bg-purple-50 text-purple-700' },
    { label: 'בקשות מעצבים', value: stats.designerRequests, color: 'bg-pink-50 text-pink-700' },
    { label: 'לחיצות WhatsApp', value: stats.whatsappClicks, color: 'bg-emerald-50 text-emerald-700' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {statCards.map((card) => (
        <Card key={card.label} className={`p-6 ${card.color}`}>
          <p className="text-sm font-medium opacity-80">{card.label}</p>
          <p className="text-3xl font-bold mt-1">{card.value}</p>
        </Card>
      ))}
    </div>
  );
}

function ProfessionalsTab({ onUpdate }: { onUpdate: () => void }) {
  const [professionals, setProfessionals] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/professionals');
    setProfessionals(await res.json());
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/admin/professionals', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    fetchData();
    onUpdate();
  };

  if (loading) return <LoadingSpinner />;

  const statusLabels: Record<string, string> = {
    pending: 'ממתין',
    approved: 'מאושר',
    rejected: 'נדחה',
  };
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-3">
      {professionals.map((p) => (
        <Card key={p.id} className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="font-bold text-gray-800">{p.name}</h3>
              <p className="text-sm text-gray-500">
                {p.professionType} | {p.area} | {p.phone}
              </p>
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[p.status]}`}>
                {statusLabels[p.status]}
              </span>
            </div>
            <div className="flex gap-2">
              {p.status !== 'approved' && (
                <Button size="sm" variant="success" onClick={() => updateStatus(p.id, 'approved')}>
                  אישור
                </Button>
              )}
              {p.status !== 'rejected' && (
                <Button size="sm" variant="danger" onClick={() => updateStatus(p.id, 'rejected')}>
                  דחייה
                </Button>
              )}
              {p.status !== 'pending' && (
                <Button size="sm" variant="secondary" onClick={() => updateStatus(p.id, 'pending')}>
                  ממתין
                </Button>
              )}
            </div>
          </div>
        </Card>
      ))}
      {professionals.length === 0 && (
        <p className="text-center text-gray-400 py-8">אין בעלי מקצוע</p>
      )}
    </div>
  );
}

function ReviewsTab() {
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/reviews');
    setReviews(await res.json());
    setLoading(false);
  };

  const toggleHidden = async (id: string, isHidden: boolean) => {
    await fetch('/api/admin/reviews', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, isHidden }),
    });
    fetchData();
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-3">
      {reviews.map((r) => (
        <Card key={r.id} className={`p-4 ${r.isHidden ? 'opacity-50' : ''}`}>
          <div className="flex items-start justify-between flex-wrap gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-sm text-gray-800">
                  {r.user.name} ({r.user.email})
                </span>
                <span className="text-xs text-gray-400">→</span>
                <span className="text-sm text-gray-600">{r.professional.name}</span>
              </div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full text-xs font-bold">
                  {r.rating}/10
                </span>
                {r.isAnonymous && (
                  <span className="bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full text-xs">
                    אנונימי
                  </span>
                )}
                {r.isHidden && (
                  <span className="bg-red-100 text-red-500 px-2 py-0.5 rounded-full text-xs">
                    מוסתר
                  </span>
                )}
              </div>
              <p className="text-sm text-gray-600">{r.text}</p>
              <p className="text-xs text-gray-300 mt-1">
                {new Date(r.createdAt).toLocaleDateString('he-IL')}
              </p>
            </div>
            <Button
              size="sm"
              variant={r.isHidden ? 'success' : 'danger'}
              onClick={() => toggleHidden(r.id, !r.isHidden)}
            >
              {r.isHidden ? 'הצג' : 'הסתר'}
            </Button>
          </div>
        </Card>
      ))}
      {reviews.length === 0 && (
        <p className="text-center text-gray-400 py-8">אין ביקורות</p>
      )}
    </div>
  );
}

function JoinRequestsTab({ onUpdate }: { onUpdate: () => void }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/join-requests');
    setRequests(await res.json());
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/admin/join-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    fetchData();
    onUpdate();
  };

  if (loading) return <LoadingSpinner />;

  const statusLabels: Record<string, string> = { pending: 'ממתין', approved: 'מאושר', rejected: 'נדחה' };
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-3">
      {requests.map((r) => (
        <Card key={r.id} className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="font-bold text-gray-800">{r.name}</h3>
              <p className="text-sm text-gray-500">
                {r.professionType} | {r.area} | {r.phone}
              </p>
              {r.message && <p className="text-sm text-gray-400 mt-1">{r.message}</p>}
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[r.status]}`}>
                {statusLabels[r.status]}
              </span>
            </div>
            {r.status === 'pending' && (
              <div className="flex gap-2">
                <Button size="sm" variant="success" onClick={() => updateStatus(r.id, 'approved')}>
                  אישור
                </Button>
                <Button size="sm" variant="danger" onClick={() => updateStatus(r.id, 'rejected')}>
                  דחייה
                </Button>
              </div>
            )}
          </div>
        </Card>
      ))}
      {requests.length === 0 && (
        <p className="text-center text-gray-400 py-8">אין בקשות הצטרפות</p>
      )}
    </div>
  );
}

function DesignerRequestsTab({ onUpdate }: { onUpdate: () => void }) {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const res = await fetch('/api/admin/designer-requests');
    setRequests(await res.json());
    setLoading(false);
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch('/api/admin/designer-requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    fetchData();
    onUpdate();
  };

  if (loading) return <LoadingSpinner />;

  const statusLabels: Record<string, string> = { pending: 'ממתין', approved: 'מאושר', rejected: 'נדחה' };
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    approved: 'bg-green-100 text-green-700',
    rejected: 'bg-red-100 text-red-700',
  };

  return (
    <div className="space-y-3">
      {requests.map((r) => (
        <Card key={r.id} className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="font-bold text-gray-800">{r.name}</h3>
              <p className="text-sm text-gray-500">{r.email}</p>
              {r.portfolioLink && (
                <a href={r.portfolioLink} target="_blank" rel="noopener noreferrer" className="text-sm text-primary-600 hover:underline">
                  פורטפוליו
                </a>
              )}
              {r.message && <p className="text-sm text-gray-400 mt-1">{r.message}</p>}
              <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${statusColors[r.status]}`}>
                {statusLabels[r.status]}
              </span>
            </div>
            {r.status === 'pending' && (
              <div className="flex gap-2">
                <Button size="sm" variant="success" onClick={() => updateStatus(r.id, 'approved')}>
                  אישור (יצירת משתמש)
                </Button>
                <Button size="sm" variant="danger" onClick={() => updateStatus(r.id, 'rejected')}>
                  דחייה
                </Button>
              </div>
            )}
          </div>
        </Card>
      ))}
      {requests.length === 0 && (
        <p className="text-center text-gray-400 py-8">אין בקשות מעצבים</p>
      )}
    </div>
  );
}

function EmailTab() {
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirm('האם לשלוח את המייל לכל המעצבים?')) return;
    setSending(true);
    try {
      const res = await fetch('/api/admin/email-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, content }),
      });
      if (res.ok) {
        setSent(true);
        setSubject('');
        setContent('');
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <Card className="p-6 max-w-2xl">
      <h2 className="text-lg font-bold text-gray-800 mb-4">שליחת מייל לכל המעצבים</h2>
      {sent && (
        <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-4 text-sm">
          המייל נשלח בהצלחה!
        </div>
      )}
      <form onSubmit={handleSend} className="space-y-4">
        <Input
          label="נושא"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="נושא המייל"
        />
        <Textarea
          label="תוכן (HTML)"
          required
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="תוכן המייל..."
          rows={8}
        />
        <Button type="submit" loading={sending}>
          שלח לכל המעצבים
        </Button>
      </form>
    </Card>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex justify-center py-16">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600" />
    </div>
  );
}
