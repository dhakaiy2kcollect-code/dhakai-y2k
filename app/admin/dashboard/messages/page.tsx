"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Message = {
  id: string; name: string; email: string; message: string; is_read: boolean; created_at: string;
};

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    setLoading(true);
    const { data } = await supabase.from("messages").select("*").order("created_at", { ascending: false });
    if (data) setMessages(data);
    setLoading(false);
  };

  useEffect(() => { fetchMessages(); }, []);

  const markAsRead = async (id: string) => {
    await supabase.from("messages").update({ is_read: true }).eq("id", id);
    fetchMessages();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this message?")) return;
    await supabase.from("messages").delete().eq("id", id);
    fetchMessages();
  };

  const unread = messages.filter(m => !m.is_read).length;

  return (
    <div className="w-full space-y-6">
      <div>
        <h1 className="font-display text-3xl md:text-4xl text-offwhite">CUSTOMER <span className="text-red-glow">MESSAGES</span></h1>
        <p className="text-gray-500 text-sm mt-1">{messages.length} messages • {unread} unread</p>
      </div>

      {loading ? (
        <p className="text-gray-400">Loading...</p>
      ) : messages.length === 0 ? (
        <div className="text-center py-20 bg-[#0a0a0a] border border-gray-800 rounded-lg">
          <p className="text-gray-400">No messages yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`border p-5 rounded-lg transition-all ${
                msg.is_read
                  ? "bg-[#0a0a0a] border-gray-800"
                  : "bg-gradient-to-br from-red-main/10 to-[#0a0a0a] border-red-main/40 shadow-[0_0_20px_rgba(220,20,60,0.1)]"
              }`}
            >
              <div className="flex flex-col md:flex-row justify-between mb-3 gap-2">
                <div className="flex items-center gap-2">
                  {!msg.is_read && <span className="w-2 h-2 rounded-full bg-red-glow animate-pulse"></span>}
                  <h3 className="font-bold text-offwhite">{msg.name}</h3>
                  <span className="text-xs text-gray-500">({msg.email})</span>
                </div>
                <p className="text-xs text-gray-500">{new Date(msg.created_at).toLocaleString()}</p>
              </div>
              <p className="text-gray-300 mb-4 leading-relaxed">{msg.message}</p>
              <div className="flex gap-3">
                {!msg.is_read && (
                  <button onClick={() => markAsRead(msg.id)} className="text-green-500 text-xs border border-green-500/30 px-3 py-1 rounded hover:bg-green-500/10 transition">
                    Mark as Read
                  </button>
                )}
                <button onClick={() => handleDelete(msg.id)} className="text-red-500 text-xs border border-red-500/30 px-3 py-1 rounded hover:bg-red-500/10 transition">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}