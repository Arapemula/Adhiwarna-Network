import React, { useState } from 'react';
import type { Broadcast, ChatMessage, SupportTicket, Branch } from '../../types';
import { MessageSquare, Megaphone, Send, CheckCheck, Plus } from 'lucide-react';

interface CommunicationHubViewProps {
  broadcasts: Broadcast[];
  chatMessages: ChatMessage[];
  tickets: SupportTicket[];
  branches: Branch[];
  onSendMessage: (msg: string) => void;
  onAcknowledgeBroadcast: (broadcastId: string) => void;
  onAddTicket: (ticket: SupportTicket) => void;
}

export const CommunicationHubView: React.FC<CommunicationHubViewProps> = ({
  broadcasts,
  chatMessages,
  tickets,
  branches,
  onSendMessage,
  onAcknowledgeBroadcast,
  onAddTicket,
}) => {
  const [activeTab, setActiveTab] = useState<'BROADCAST' | 'CHAT' | 'TICKETS'>('BROADCAST');
  const [inputMessage, setInputMessage] = useState('');
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<'POS Hardware' | 'Jaringan Network' | 'Inventory Discrepancy' | 'Lainnya'>('POS Hardware');
  const [ticketDescription, setTicketDescription] = useState('');

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;
    onSendMessage(inputMessage);
    setInputMessage('');
  };

  const handleCreateTicket = () => {
    if (!ticketSubject.trim()) return;
    const newTck: SupportTicket = {
      id: `t-${Date.now()}`,
      ticketNumber: `TCK-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      branchId: branches[0].id,
      branchName: branches[0].name,
      reporterName: 'Supervisor Cabang Active',
      category: ticketCategory,
      priority: 'HIGH',
      status: 'OPEN',
      subject: ticketSubject,
      description: ticketDescription || 'Deskripsi kendala operasional cabang.',
      createdAt: new Date().toLocaleTimeString('id-ID'),
    };
    onAddTicket(newTck);
    setShowTicketModal(false);
    setTicketSubject('');
    setTicketDescription('');
  };

  return (
    <div className="space-y-6">
      {/* Top Module Header */}
      <div className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
              <MessageSquare className="w-4 h-4" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
              Pusat Komunikasi Hub & Helpdesk Support
            </h2>
          </div>
          <p className="text-xs text-slate-500">
            Pengumuman resmi HQ (Central Broadcast), koordinasi pesan cepat antar cabang, dan pelaporan tiket kendala teknis.
          </p>
        </div>

        {/* Navigation Subtabs */}
        <div className="bg-slate-100 p-1 rounded-2xl flex items-center gap-1 text-xs font-bold">
          <button
            onClick={() => setActiveTab('BROADCAST')}
            className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'BROADCAST' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            Central Broadcast
          </button>
          <button
            onClick={() => setActiveTab('CHAT')}
            className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'CHAT' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            Live Chat Cabang & HQ
          </button>
          <button
            onClick={() => setActiveTab('TICKETS')}
            className={`px-4 py-2 rounded-xl transition-all ${activeTab === 'TICKETS' ? 'bg-white text-zentra-primary shadow-sm' : 'text-slate-500'}`}
          >
            Helpdesk Tickets ({tickets.length})
          </button>
        </div>
      </div>

      {/* Tab 1: CENTRAL BROADCAST */}
      {activeTab === 'BROADCAST' && (
        <div className="space-y-4">
          {broadcasts.map((bc) => {
            const ackRate = Math.round((bc.acknowledgedBranches.length / bc.totalBranchesCount) * 100);
            return (
              <div key={bc.id} className="bg-white p-6 rounded-3xl shadow-zentra border border-purple-100/60 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Megaphone className="w-5 h-5 text-zentra-primary" />
                    <h3 className="font-extrabold text-base text-slate-900">{bc.title}</h3>
                  </div>
                  <span className="text-xs font-semibold text-slate-400">{bc.createdAt} • by {bc.author}</span>
                </div>

                <p className="text-xs text-slate-700 leading-relaxed bg-purple-50/50 p-4 rounded-2xl border border-purple-100">
                  {bc.content}
                </p>

                {/* Read Receipt Tracker Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <div className="flex-1 max-w-md">
                    <div className="flex justify-between text-xs font-bold mb-1">
                      <span className="text-slate-500">Read-Receipt Confirmation:</span>
                      <span className="text-purple-700">{bc.acknowledgedBranches.length} dari {bc.totalBranchesCount} Cabang ({ackRate}%)</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                      <div className="bg-gradient-to-r from-zentra-primary to-purple-600 h-full rounded-full transition-all" style={{ width: `${ackRate}%` }} />
                    </div>
                  </div>

                  <button
                    onClick={() => onAcknowledgeBroadcast(bc.id)}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                  >
                    <CheckCheck className="w-4 h-4 text-emerald-600" />
                    <span>Konfirmasi Sudah Dibaca (Ack)</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab 2: LIVE CHAT */}
      {activeTab === 'CHAT' && (
        <div className="bg-white rounded-3xl shadow-zentra border border-purple-100/60 p-6 flex flex-col h-[500px] justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-zentra-primary" />
              <span>Inter-Branch & HQ Coordination Channel</span>
            </h3>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-xl">
              ● Live WebSocket Active
            </span>
          </div>

          {/* Chat Stream */}
          <div className="flex-1 overflow-y-auto my-4 space-y-4 pr-2">
            {chatMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-xl ${msg.isHQ ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
              >
                <img
                  src={msg.senderAvatar}
                  alt={msg.senderName}
                  className="w-9 h-9 rounded-xl object-cover"
                />
                <div className={`p-4 rounded-2xl text-xs ${
                  msg.isHQ
                    ? 'bg-purple-50 text-slate-900 border border-purple-100'
                    : 'bg-zentra-primary text-white shadow-md'
                }`}>
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="font-extrabold">{msg.senderName} ({msg.senderRole})</span>
                    <span className={`text-[10px] ${msg.isHQ ? 'text-slate-400' : 'text-purple-200'}`}>{msg.timestamp}</span>
                  </div>
                  <p className="leading-relaxed">{msg.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Chat */}
          <form onSubmit={handleSendChat} className="flex items-center gap-2 pt-3 border-t border-slate-100">
            <input
              type="text"
              placeholder="Tulis pesan koordinasi cabang / HQ..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 bg-slate-50 text-xs font-semibold p-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              className="bg-zentra-primary hover:bg-zentra-primaryHover text-white p-3 rounded-2xl shadow-md transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Tab 3: HELPDESK TICKETS */}
      {activeTab === 'TICKETS' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-base text-slate-900">Daftar Tiket Kendala Operasional ({tickets.length})</h3>
            <button
              onClick={() => setShowTicketModal(true)}
              className="bg-zentra-primary hover:bg-zentra-primaryHover text-white px-4 py-2 rounded-2xl text-xs font-bold shadow-md flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Tiket Support Baru</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {tickets.map((tck) => (
              <div key={tck.id} className="bg-white p-5 rounded-3xl shadow-zentra border border-purple-100/60 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold text-purple-700">{tck.ticketNumber}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-xl ${
                    tck.status === 'OPEN'
                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                      : tck.status === 'IN_PROGRESS'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {tck.status}
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-sm text-slate-900">{tck.subject}</h4>
                  <p className="text-xs text-slate-500 mt-1">{tck.description}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400 font-semibold">
                  <span>{tck.branchName} • {tck.reporterName}</span>
                  <span>{tck.createdAt}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Ticket Modal */}
      {showTicketModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-purple-100">
            <h3 className="font-extrabold text-base text-slate-900">Laporkan Kendala Alat / Teknis</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Subjek Kendala</label>
                <input
                  type="text"
                  placeholder="e.g. Printer POS Thermal Paper Jam..."
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full bg-slate-50 text-xs font-bold p-2.5 rounded-xl border border-slate-200 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Kategori Issues</label>
                <select
                  value={ticketCategory}
                  onChange={(e) => setTicketCategory(e.target.value as any)}
                  className="w-full bg-slate-50 text-xs font-bold p-2.5 rounded-xl border border-slate-200 focus:outline-none"
                >
                  <option value="POS Hardware">POS Hardware</option>
                  <option value="Jaringan Network">Jaringan Network</option>
                  <option value="Inventory Discrepancy">Inventory Discrepancy</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Deskripsi Masalah</label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan detail kendala..."
                  value={ticketDescription}
                  onChange={(e) => setTicketDescription(e.target.value)}
                  className="w-full bg-slate-50 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setShowTicketModal(false)}
                className="w-1/2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs"
              >
                Batal
              </button>
              <button
                onClick={handleCreateTicket}
                className="w-1/2 bg-zentra-primary hover:bg-zentra-primaryHover text-white py-2.5 rounded-xl font-bold text-xs shadow-md"
              >
                Kirim Tiket ke HQ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
