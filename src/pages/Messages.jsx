import { useEffect, useState } from 'react';
import { Send } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import api from '../api/axios';

export default function Messages() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);

  const load = () =>
    api.get('/messages/mine').then((res) => {
      setConversations(res.data);
      setActiveId((current) => current ?? res.data[0]?._id ?? null);
    }).catch(() => {}).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const active = conversations.find((c) => c._id === activeId);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!draft.trim() || !activeId) return;
    await api.post(`/messages/${activeId}`, { text: draft.trim() });
    setDraft('');
    load();
  };

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="font-bold text-xl mb-6">Messages</h1>

        {loading ? (
          <p className="text-sm text-slate-400">Loading conversations...</p>
        ) : (
          <div className="card overflow-hidden flex" style={{ height: 560 }}>
            <div className="w-72 shrink-0 border-r border-slate-100 overflow-y-auto">
              {conversations.map((c) => (
                <button
                  key={c._id}
                  onClick={() => setActiveId(c._id)}
                  className={`w-full text-left px-4 py-3 border-b border-slate-100 hover:bg-slate-50 ${activeId === c._id ? 'bg-brand-50' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium">{c.seller?.name}</p>
                    {c.unread && <span className="w-2 h-2 rounded-full bg-brand-600" />}
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">{c.lastMessage}</p>
                </button>
              ))}
              {conversations.length === 0 && (
                <p className="p-4 text-xs text-slate-400">
                  No conversations yet. Visit a product page and tap "Message seller" to start one.
                </p>
              )}
            </div>

            <div className="flex-1 flex flex-col">
              {active ? (
                <>
                  <div className="px-4 py-3 border-b border-slate-100">
                    <p className="text-sm font-semibold">{active.seller?.name}</p>
                  </div>
                  <div className="flex-1 overflow-y-auto p-4 space-y-3">
                    {active.messages.map((m) => (
                      <div key={m._id} className={`flex ${m.from === 'customer' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-xs px-3 py-2 rounded-2xl text-sm ${m.from === 'customer' ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-700'}`}>
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <form onSubmit={handleSend} className="p-3 border-t border-slate-100 flex gap-2">
                    <input
                      className="input flex-1"
                      placeholder="Type a message..."
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                    />
                    <button type="submit" className="btn-primary flex items-center gap-1.5 text-sm px-4">
                      <Send className="w-4 h-4" /> Send
                    </button>
                  </form>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
                  Select a conversation
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
