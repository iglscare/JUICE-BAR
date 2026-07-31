import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRTable } from '../../types';
import {
  QrCode,
  Plus,
  Search,
  Printer,
  Copy,
  Check,
  Eye,
  X,
  Sparkles,
  MapPin,
  RefreshCw,
  Download
} from 'lucide-react';

interface AdminQRTablesViewProps {
  tables: QRTable[];
  onAddTable: (table: QRTable) => void;
  onUpdateTableStatus: (tableId: string, status: 'Occupied' | 'Available' | 'Reserved') => void;
}

export const AdminQRTablesView: React.FC<AdminQRTablesViewProps> = ({
  tables,
  onAddTable,
  onUpdateTableStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [locationFilter, setLocationFilter] = useState<string>('all');
  const [selectedTable, setSelectedTable] = useState<QRTable | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Table Form
  const [newTableName, setNewTableName] = useState('');
  const [newLocation, setNewLocation] = useState<'Indoor Main Dining' | 'Patio Garden' | 'Bar Counter' | 'VIP Lounge'>('Indoor Main Dining');

  const filteredTables = tables.filter((tbl) => {
    const matchesSearch =
      tbl.tableNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tbl.qrToken.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = locationFilter === 'all' || tbl.location === locationFilter;
    return matchesSearch && matchesLocation;
  });

  const handleCopyToken = (token: string) => {
    navigator.clipboard.writeText(`https://fitnessjuicebar.com/order?token=${token}`);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const handleCreateNewTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName) return;

    const newTbl: QRTable = {
      id: `tbl-${Date.now()}`,
      tableNumber: newTableName.startsWith('Table') ? newTableName : `Table #${newTableName}`,
      qrToken: `fjb_table_${Date.now()}_token`,
      location: newLocation,
      status: 'Available',
      scansToday: 0,
    };

    onAddTable(newTbl);
    setIsAddModalOpen(false);
    setNewTableName('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Smart QR Table & Token Manager
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              {tables.length} Tables Registered
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Generate, print, and track QR code tokens for venue tables, VIP booths, and bar counters.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Table QR Token</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search table number or QR token..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {['all', 'Indoor Main Dining', 'Patio Garden', 'Bar Counter', 'VIP Lounge'].map((loc) => (
            <button
              key={loc}
              onClick={() => setLocationFilter(loc)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                locationFilter === loc
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {loc === 'all' ? 'All Locations' : loc}
            </button>
          ))}
        </div>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredTables.map((tbl) => (
          <motion.div
            key={tbl.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[24px] p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="font-mono text-sm font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-xl">
                  {tbl.tableNumber}
                </span>

                <button
                  onClick={() =>
                    onUpdateTableStatus(
                      tbl.id,
                      tbl.status === 'Occupied'
                        ? 'Available'
                        : tbl.status === 'Available'
                        ? 'Reserved'
                        : 'Occupied'
                    )
                  }
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                    tbl.status === 'Occupied'
                      ? 'bg-rose-100 text-rose-800'
                      : tbl.status === 'Available'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {tbl.status}
                </button>
              </div>

              {/* QR Visual Token Frame */}
              <div className="w-full h-36 rounded-2xl bg-slate-50 border border-slate-200/80 p-4 flex flex-col items-center justify-center mb-3 text-center">
                <QrCode className="w-16 h-16 text-slate-900 mb-1" />
                <span className="text-[10px] font-mono text-slate-500 truncate w-full px-2">
                  {tbl.qrToken}
                </span>
              </div>

              <div className="space-y-1 text-xs text-slate-600 mb-4">
                <span className="flex items-center gap-1 text-slate-500 text-[11px]">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  {tbl.location}
                </span>
                <span className="font-mono text-[11px] block font-semibold text-slate-700">
                  Daily Scans: <strong>{tbl.scansToday}</strong>
                </span>
                {tbl.activeOrderId && (
                  <span className="font-mono text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded inline-block">
                    Active Order: {tbl.activeOrderId}
                  </span>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setSelectedTable(tbl)}
                className="flex-1 inline-flex items-center justify-center gap-1 py-2 rounded-full bg-slate-900 hover:bg-black text-white font-bold text-[11px] transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print QR Card</span>
              </button>

              <button
                onClick={() => handleCopyToken(tbl.qrToken)}
                className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                title="Copy QR Order Link"
              >
                {copiedToken === tbl.qrToken ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* PRINTABLE QR CARD MODAL */}
      <AnimatePresence>
        {selectedTable && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-8 max-w-sm w-full border border-slate-100 shadow-2xl relative text-center space-y-6"
            >
              <button
                onClick={() => setSelectedTable(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="border-4 border-slate-900 p-6 rounded-3xl space-y-4 bg-white">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-slate-400 block">
                  FITNESS JUICE BAR
                </span>

                <div className="bg-slate-900 text-white p-3 rounded-2xl">
                  <h3 className="font-serif text-2xl font-bold">{selectedTable.tableNumber}</h3>
                  <span className="text-[10px] font-mono text-emerald-400 uppercase">
                    {selectedTable.location}
                  </span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-center">
                  <QrCode className="w-36 h-36 text-slate-900" />
                </div>

                <p className="text-xs font-bold text-slate-900 leading-snug">
                  SCAN QR TO ORDER FRESH COLD-PRESSED JUICES DIRECTLY TO YOUR TABLE
                </p>

                <span className="text-[10px] font-mono text-slate-400 block truncate">
                  Token: {selectedTable.qrToken}
                </span>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => alert(`Printing official QR standee for ${selectedTable.tableNumber}...`)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 rounded-full flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Table Standee</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD NEW TABLE MODAL */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 max-w-md w-full border border-slate-100 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-serif text-xl font-bold text-slate-900">Add Table QR Token</h3>
                <button onClick={() => setIsAddModalOpen(false)} className="p-1.5 rounded-full bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateNewTable} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Table Designation</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Table #07 or VIP Booth #3"
                    value={newTableName}
                    onChange={(e) => setNewTableName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Venue Section Location</label>
                  <select
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:border-emerald-500"
                  >
                    <option value="Indoor Main Dining">Indoor Main Dining</option>
                    <option value="Patio Garden">Patio Garden</option>
                    <option value="Bar Counter">Bar Counter</option>
                    <option value="VIP Lounge">VIP Lounge</option>
                  </select>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md"
                  >
                    Generate QR Token
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default AdminQRTablesView;
