import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { HeaderBanner } from './components/HeaderBanner';
import { DashboardOverview } from './components/views/DashboardOverview';
import { GISAnalyticsView } from './components/views/GISAnalyticsView';
import { HQMasterDataView } from './components/views/HQMasterDataView';
import { BranchPOSView } from './components/views/BranchPOSView';
import { BranchOpsView } from './components/views/BranchOpsView';
import { SupplyChainView } from './components/views/SupplyChainView';
import { CommunicationHubView } from './components/views/CommunicationHubView';

import {
  mockBranches,
  mockProducts,
  mockPriceZones,
  mockInventories,
  mockTransactions,
  mockBroadcasts,
  mockChatMessages,
  mockTickets,
  mockStockTransfers,
} from './data/mockData';

import type { Branch, Transaction, StockTransfer, SupportTicket, ChatMessage } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedRole, setSelectedRole] = useState<string>('SUPER_ADMIN');
  const [selectedBranch, setSelectedBranch] = useState<Branch>(mockBranches[0]);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [pendingSyncQueue, setPendingSyncQueue] = useState<Transaction[]>([]);
  const [autoSyncNotification, setAutoSyncNotification] = useState<string | null>(null);

  // Application Data States
  const [branches] = useState<Branch[]>(mockBranches);
  const [products, setProducts] = useState(mockProducts);
  const [, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [stockTransfers, setStockTransfers] = useState<StockTransfer[]>(mockStockTransfers);
  const [broadcasts, setBroadcasts] = useState(mockBroadcasts);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [tickets, setTickets] = useState<SupportTicket[]>(mockTickets);
  const [inventories] = useState(mockInventories);

  // Automatically listen to real browser online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // AUTOMATIC SYNC: When connection is ONLINE and there are pending offline transactions, sync automatically!
  useEffect(() => {
    if (isOnline && pendingSyncQueue.length > 0) {
      const count = pendingSyncQueue.length;
      const syncedItems = pendingSyncQueue.map((tx) => ({ ...tx, syncStatus: 'SYNCED' as const }));
      setTransactions((prev) => [...syncedItems, ...prev]);
      setPendingSyncQueue([]);

      // Toast notification for auto-sync execution
      setAutoSyncNotification(`⚡ Sync Otomatis: ${count} transaksi offline berhasil disinkronkan ke server HQ!`);
      const timer = setTimeout(() => setAutoSyncNotification(null), 4000);
      return () => clearTimeout(timer);
    }
  }, [isOnline, pendingSyncQueue]);

  // Handle POS New Transaction
  const handleNewTransaction = (newTx: Transaction) => {
    if (isOnline) {
      setTransactions((prev) => [newTx, ...prev]);
    } else {
      setPendingSyncQueue((prev) => [...prev, newTx]);
    }
  };

  // Manual Sync Fallback (If user clicks manually)
  const handleManualSync = () => {
    if (pendingSyncQueue.length === 0) return;
    const count = pendingSyncQueue.length;
    const syncedItems = pendingSyncQueue.map((tx) => ({ ...tx, syncStatus: 'SYNCED' as const }));
    setTransactions((prev) => [...syncedItems, ...prev]);
    setPendingSyncQueue([]);
    setAutoSyncNotification(`⚡ Sync Manual: ${count} transaksi offline berhasil disinkronkan ke server HQ!`);
    setTimeout(() => setAutoSyncNotification(null), 4000);
  };

  // Chat message send
  const handleSendChat = (text: string) => {
    const newMsg: ChatMessage = {
      id: `c-${Date.now()}`,
      senderId: 'u-current',
      senderName: selectedRole === 'SUPER_ADMIN' ? 'Central HQ Admin' : 'Supervisor ' + selectedBranch.name,
      senderRole: selectedRole,
      senderAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80',
      message: text,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      isHQ: selectedRole === 'SUPER_ADMIN',
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const handleAcknowledgeBroadcast = (broadcastId: string) => {
    setBroadcasts((prev) =>
      prev.map((bc) => {
        if (bc.id === broadcastId && !bc.acknowledgedBranches.includes(selectedBranch.id)) {
          return { ...bc, acknowledgedBranches: [...bc.acknowledgedBranches, selectedBranch.id] };
        }
        return bc;
      })
    );
  };

  const handleAddStockTransfer = (st: StockTransfer) => {
    setStockTransfers((prev) => [st, ...prev]);
  };

  const handleAddTicket = (tck: SupportTicket) => {
    setTickets((prev) => [tck, ...prev]);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 max-w-[1600px] mx-auto flex flex-col md:flex-row gap-6">
      {/* 1. Left Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedRole={selectedRole}
        selectedBranch={selectedBranch}
      />

      {/* 2. Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        {/* Floating Auto-Sync Notification Toast */}
        {autoSyncNotification && (
          <div className="fixed top-6 right-6 z-50 bg-slate-900/90 backdrop-blur-md text-emerald-300 px-4 py-3 rounded-2xl shadow-2xl border border-emerald-500/30 flex items-center gap-3 animate-bounce">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
            <span className="text-xs font-bold text-white">{autoSyncNotification}</span>
          </div>
        )}

        {/* Top Visual Header Banner with Sky Illustration & Controls */}
        <HeaderBanner
          selectedRole={selectedRole}
          setSelectedRole={setSelectedRole}
          selectedBranch={selectedBranch}
          setSelectedBranch={setSelectedBranch}
          branches={branches}
          isOnline={isOnline}
          setIsOnline={setIsOnline}
          pendingSyncCount={pendingSyncQueue.length}
          onSync={handleManualSync}
        />

        {/* Dynamic Views rendering */}
        <div className="flex-1">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              branches={branches}
              onSelectBranch={(b) => {
                setSelectedBranch(b);
                setActiveTab('pos');
              }}
              onNavigateToGIS={() => setActiveTab('gis')}
            />
          )}

          {activeTab === 'gis' && (
            <GISAnalyticsView
              branches={branches}
              onSelectBranch={(b) => {
                setSelectedBranch(b);
                setActiveTab('pos');
              }}
            />
          )}

          {activeTab === 'master' && (
            <HQMasterDataView
              products={products}
              zones={mockPriceZones}
              onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
            />
          )}

          {activeTab === 'pos' && (
            <BranchPOSView
              currentBranch={selectedBranch}
              products={products}
              isOnline={isOnline}
              onNewTransaction={handleNewTransaction}
            />
          )}

          {activeTab === 'ops' && (
            <BranchOpsView currentBranch={selectedBranch} />
          )}

          {activeTab === 'supply' && (
            <SupplyChainView
              inventories={inventories}
              stockTransfers={stockTransfers}
              onAddStockTransfer={handleAddStockTransfer}
            />
          )}

          {(activeTab === 'communication' || activeTab === 'tickets') && (
            <CommunicationHubView
              broadcasts={broadcasts}
              chatMessages={chatMessages}
              tickets={tickets}
              branches={branches}
              onSendMessage={handleSendChat}
              onAcknowledgeBroadcast={handleAcknowledgeBroadcast}
              onAddTicket={handleAddTicket}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
