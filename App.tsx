
import React, { useState } from 'react';
import { AwqafProvider, useAwqaf } from './context/AwqafContext';
import Dashboard from './components/Dashboard';
import TenantDetails from './components/TenantDetails';
import { LayoutGrid, ScrollText, UserPlus } from 'lucide-react';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<'dashboard' | 'details'>('dashboard');
  const [selectedTenantId, setSelectedTenantId] = useState<string | null>(null);
  const { addTenant } = useAwqaf();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleSelectTenant = (id: string) => {
    setSelectedTenantId(id);
    setCurrentView('details');
  };

  const handleBackToDashboard = () => {
    setSelectedTenantId(null);
    setCurrentView('dashboard');
  };

  // Quick Add Tenant Form State
  const [newTenantData, setNewTenantData] = useState({
    name: '', newspaper: '', identity: '', phone: '', waqf: '', district: '', notes: ''
  });

  const handleCreateTenant = (e: React.FormEvent) => {
    e.preventDefault();
    addTenant({
        ...newTenantData,
        totalArea: { feddan: 0, qirat: 0, sahm: 0 }
    });
    setIsAddModalOpen(false);
    setNewTenantData({ name: '', newspaper: '', identity: '', phone: '', waqf: '', district: '', notes: '' });
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-sm z-30 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-lg text-white">
               <ScrollText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800 leading-tight">نظام إدارة الأوقاف</h1>
              <p className="text-xs text-gray-500">منظومة متابعة المستأجرين</p>
            </div>
          </div>
          
          <nav className="hidden md:flex gap-4">
             <button 
                onClick={handleBackToDashboard}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${currentView === 'dashboard' ? 'bg-emerald-50 text-emerald-700' : 'text-gray-500 hover:text-gray-900'}`}
             >
                <LayoutGrid className="w-4 h-4" /> لوحة التحكم
             </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {currentView === 'dashboard' ? (
          <Dashboard 
            onSelectTenant={handleSelectTenant} 
            onAddTenant={() => setIsAddModalOpen(true)}
          />
        ) : (
          <TenantDetails 
            tenantId={selectedTenantId!} 
            onBack={handleBackToDashboard} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-6 text-center text-sm text-gray-400">
        <p>&copy; {new Date().getFullYear()} نظام الأوقاف. جميع الحقوق محفوظة.</p>
      </footer>

      {/* Add Tenant Modal (Simple inline implementation) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden">
                <div className="bg-emerald-600 px-6 py-4 flex justify-between items-center text-white">
                    <h3 className="font-bold flex items-center gap-2"><UserPlus className="w-5 h-5"/> إضافة مستأجر جديد</h3>
                    <button onClick={() => setIsAddModalOpen(false)} className="hover:bg-emerald-700 rounded-full p-1">✕</button>
                </div>
                <form onSubmit={handleCreateTenant} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">اسم المستأجر</label>
                        <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                            value={newTenantData.name} onChange={e => setNewTenantData({...newTenantData, name: e.target.value})} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الجريدة (Reference)</label>
                            <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                                value={newTenantData.newspaper} onChange={e => setNewTenantData({...newTenantData, newspaper: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهوية</label>
                            <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                                value={newTenantData.identity} onChange={e => setNewTenantData({...newTenantData, identity: e.target.value})} />
                        </div>
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">الوقف</label>
                            <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                                value={newTenantData.waqf} onChange={e => setNewTenantData({...newTenantData, waqf: e.target.value})} />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                            <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                                value={newTenantData.phone} onChange={e => setNewTenantData({...newTenantData, phone: e.target.value})} />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">الناحية / المنطقة</label>
                        <input required type="text" className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none" 
                            value={newTenantData.district} onChange={e => setNewTenantData({...newTenantData, district: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ملاحظات</label>
                        <textarea className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-emerald-500 outline-none h-20 resize-none" 
                            value={newTenantData.notes} onChange={e => setNewTenantData({...newTenantData, notes: e.target.value})} />
                    </div>
                    <div className="pt-4 flex justify-end gap-2">
                        <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">إلغاء</button>
                        <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-bold">حفظ البيانات</button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AwqafProvider>
      <AppContent />
    </AwqafProvider>
  );
};

export default App;
