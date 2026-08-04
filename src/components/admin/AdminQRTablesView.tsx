import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRTable } from '../../types';
import {
  QrCode,
  Plus,
  Search,
  Printer,
  Copy,
  Check,
  X,
  Sparkles,
  Download,
  Globe,
  Save,
  Trash2,
  Power,
  RefreshCw,
  Layers,
  FileCode,
  FileImage,
  ExternalLink,
  CheckSquare,
  Square
} from 'lucide-react';
import { generateQRCodeSVG, generateQRCodePNGDataURL, triggerFileDownload } from '../../utils/qrGenerator';

interface AdminQRTablesViewProps {
  tables: QRTable[];
  onAddTable: (table: QRTable) => void;
  onUpdateTableStatus: (tableId: string, status: 'Active' | 'Disabled' | 'Occupied' | 'Available' | 'Reserved') => void;
  onDeleteTable?: (tableId: string) => void;
  onSetTables?: (tables: QRTable[]) => void;
}

export const AdminQRTablesView: React.FC<AdminQRTablesViewProps> = ({
  tables: initialTables,
  onAddTable,
  onUpdateTableStatus,
  onDeleteTable,
  onSetTables,
}) => {
  // Local Tables State synced with parent
  const [tablesList, setTablesList] = useState<QRTable[]>(initialTables);

  // Single-Time Configured Website Base URL
  const [baseUrl, setBaseUrl] = useState<string>(() => {
    return localStorage.getItem('fjb_qr_base_url') || 'https://fitnessjuicebar.com';
  });
  const [baseUrlInput, setBaseUrlInput] = useState<string>(baseUrl);
  const [baseUrlSavedToast, setBaseUrlSavedToast] = useState(false);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'Active' | 'Disabled' | 'Occupied'>('all');

  // Bulk Generator State
  const [bulkCountInput, setBulkCountInput] = useState<number>(30);
  const [isBulkGenModalOpen, setIsBulkGenModalOpen] = useState(false);

  // Multi-Selection State
  const [selectedTableIds, setSelectedTableIds] = useState<string[]>([]);

  // Modals State
  const [printModalTable, setPrintModalTable] = useState<QRTable | null>(null);
  const [printPaperSize, setPrintPaperSize] = useState<'A6' | 'A5' | 'A4'>('A5');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Sync state changes with parent if provided
  const updateLocalAndParentTables = (newTables: QRTable[]) => {
    setTablesList(newTables);
    if (onSetTables) {
      onSetTables(newTables);
    }
  };

  // Base URL Save & Auto-Regenerate All Table QR Links
  const handleSaveBaseUrl = (e: React.FormEvent) => {
    e.preventDefault();
    let cleaned = baseUrlInput.trim().replace(/\/+$/, '');
    if (!cleaned.startsWith('http://') && !cleaned.startsWith('https://')) {
      cleaned = `https://${cleaned}`;
    }
    setBaseUrl(cleaned);
    setBaseUrlInput(cleaned);
    localStorage.setItem('fjb_qr_base_url', cleaned);

    // Auto-regenerate URLs for every registered table dynamically
    const regenerated = tablesList.map((tbl) => ({
      ...tbl,
      qrUrl: `${cleaned}/table/${tbl.id.replace('tbl-', '')}`,
    }));

    updateLocalAndParentTables(regenerated);
    setBaseUrlSavedToast(true);
    setTimeout(() => setBaseUrlSavedToast(false), 3000);
  };

  // One-Click Bulk Table Generation (e.g. 10, 30, 50, 100 tables)
  const handleBulkGenerateTables = (count: number) => {
    const newTables: QRTable[] = [];
    const base = baseUrl.replace(/\/+$/, '');

    for (let i = 1; i <= count; i++) {
      const numStr = i.toString();
      const slug = `table/${numStr}`;
      const url = `${base}/${slug}`;

      newTables.push({
        id: `tbl-${i}`,
        tableNumber: `Table ${i}`,
        slug: slug,
        qrUrl: url,
        qrToken: `fjb_qr_table_${i}_token_${Math.random().toString(36).substring(2, 6)}`,
        location: i <= 10 ? 'Indoor Main Dining' : i <= 20 ? 'Patio Garden' : 'VIP Lounge',
        status: 'Active',
        scansToday: Math.floor(Math.random() * 25),
      });
    }

    updateLocalAndParentTables(newTables);
    setIsBulkGenModalOpen(false);
    setSelectedTableIds([]);
  };

  // Filtered Tables List
  const filteredTables = tablesList.filter((tbl) => {
    const matchesSearch =
      tbl.tableNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tbl.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tbl.qrUrl.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || tbl.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Copy Link Helper
  const handleCopyLink = (table: QRTable) => {
    navigator.clipboard.writeText(table.qrUrl);
    setCopiedId(table.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Single Card Actions
  const handleDownloadSVG = (table: QRTable) => {
    const svgStr = generateQRCodeSVG(table.qrUrl, 400);
    triggerFileDownload(svgStr, `fitness_juice_bar_${table.slug.replace('/', '_')}.svg`, 'image/svg+xml');
  };

  const handleDownloadPNG = async (table: QRTable) => {
    const pngUrl = await generateQRCodePNGDataURL(table.qrUrl, 500);
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = `fitness_juice_bar_${table.slug.replace('/', '_')}.png`;
    a.click();
  };

  const handleToggleTableStatus = (tableId: string) => {
    const updated = tablesList.map((t) => {
      if (t.id === tableId) {
        const nextStatus = t.status === 'Disabled' ? 'Active' : 'Disabled';
        return { ...t, status: nextStatus as any };
      }
      return t;
    });
    updateLocalAndParentTables(updated);
  };

  const handleDeleteSingleTable = (tableId: string) => {
    const updated = tablesList.filter((t) => t.id !== tableId);
    updateLocalAndParentTables(updated);
    if (onDeleteTable) onDeleteTable(tableId);
  };

  // Bulk Multi-Select Operations
  const handleToggleSelectAll = () => {
    if (selectedTableIds.length === filteredTables.length) {
      setSelectedTableIds([]);
    } else {
      setSelectedTableIds(filteredTables.map((t) => t.id));
    }
  };

  const handleToggleSelectCard = (id: string) => {
    if (selectedTableIds.includes(id)) {
      setSelectedTableIds((prev) => prev.filter((i) => i !== id));
    } else {
      setSelectedTableIds((prev) => [...prev, id]);
    }
  };

  const handleBulkDisable = () => {
    const updated = tablesList.map((t) =>
      selectedTableIds.includes(t.id) ? { ...t, status: 'Disabled' as const } : t
    );
    updateLocalAndParentTables(updated);
  };

  const handleBulkEnable = () => {
    const updated = tablesList.map((t) =>
      selectedTableIds.includes(t.id) ? { ...t, status: 'Active' as const } : t
    );
    updateLocalAndParentTables(updated);
  };

  const handleBulkDelete = () => {
    const updated = tablesList.filter((t) => !selectedTableIds.includes(t.id));
    updateLocalAndParentTables(updated);
    setSelectedTableIds([]);
  };

  // Print Window Trigger
  const triggerPrintWindow = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Enterprise QR Table Management Suite
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              {tablesList.length} Tables Registered
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Bulk generate QR table codes, export PNG/SVG files, and print standees for your entire restaurant in seconds.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsBulkGenModalOpen(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>One-Click Bulk Generator</span>
          </button>
        </div>
      </div>

      {/* Single-Time Website Base URL Configuration Bar */}
      <form onSubmit={handleSaveBaseUrl} className="bg-gradient-to-r from-slate-900 via-[#0A2330] to-slate-900 rounded-[24px] p-5 text-white shadow-lg border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold tracking-wider block">
              PERMANENT CONFIGURATION
            </span>
            <h3 className="font-serif text-base font-bold text-white">
              Website Base URL Config
            </h3>
            <p className="text-xs text-slate-400">
              Configured once. Changing this URL automatically regenerates every table QR code dynamically.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <input
            type="text"
            value={baseUrlInput}
            onChange={(e) => setBaseUrlInput(e.target.value)}
            placeholder="https://fitnessjuicebar.com"
            required
            className="bg-slate-950/80 border border-slate-700 focus:border-emerald-500 rounded-xl px-4 py-2 text-xs font-mono font-bold text-white w-full md:w-72 focus:outline-none"
          />
          <button
            type="submit"
            className="bg-emerald-500 hover:bg-emerald-400 text-[#051A24] font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            {baseUrlSavedToast ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
            <span>{baseUrlSavedToast ? 'Regenerated All!' : 'Save & Update All'}</span>
          </button>
        </div>
      </form>

      {/* Toolbar & Search Bar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search table number or URL..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Filter pills */}
          <div className="flex items-center gap-1">
            {(['all', 'Active', 'Disabled', 'Occupied'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st === 'all' ? 'All' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Bulk Controls */}
        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <button
            onClick={handleToggleSelectAll}
            className="px-3.5 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5"
          >
            {selectedTableIds.length === filteredTables.length && filteredTables.length > 0 ? (
              <CheckSquare className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Square className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span>Select All ({selectedTableIds.length})</span>
          </button>

          {selectedTableIds.length > 0 && (
            <div className="flex items-center gap-1.5 animate-fade-in">
              <button
                onClick={handleBulkEnable}
                className="px-3 py-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-full text-xs font-bold hover:bg-emerald-100"
              >
                Enable Selected
              </button>
              <button
                onClick={handleBulkDisable}
                className="px-3 py-1.5 bg-amber-50 text-amber-800 border border-amber-200 rounded-full text-xs font-bold hover:bg-amber-100"
              >
                Disable
              </button>
              <button
                onClick={handleBulkDelete}
                className="px-3 py-1.5 bg-rose-50 text-rose-800 border border-rose-200 rounded-full text-xs font-bold hover:bg-rose-100"
              >
                Delete ({selectedTableIds.length})
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Enterprise Table Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {filteredTables.map((tbl) => {
          const isSelected = selectedTableIds.includes(tbl.id);
          const isTableDisabled = tbl.status === 'Disabled';

          return (
            <motion.div
              key={tbl.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className={`bg-white rounded-[28px] p-5 border transition-all flex flex-col justify-between shadow-xs hover:shadow-md relative ${
                isSelected ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-100'
              } ${isTableDisabled ? 'opacity-70 bg-slate-50/50' : ''}`}
            >
              {/* Top Bar with Select Checkbox & Status */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleSelectCard(tbl.id)}
                      className="text-slate-400 hover:text-emerald-600 transition-colors"
                    >
                      {isSelected ? (
                        <CheckSquare className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-300" />
                      )}
                    </button>
                    <span className="font-mono text-base font-extrabold text-slate-900 bg-slate-100 px-3 py-0.5 rounded-xl">
                      {tbl.tableNumber}
                    </span>
                  </div>

                  <button
                    onClick={() => handleToggleTableStatus(tbl.id)}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                      tbl.status === 'Disabled'
                        ? 'bg-rose-100 text-rose-800'
                        : tbl.status === 'Occupied'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {tbl.status}
                  </button>
                </div>

                {/* Dynamic Vector SVG QR Code Container */}
                <div className="w-full h-44 rounded-2xl bg-white border border-slate-200/80 p-3 flex flex-col items-center justify-center mb-3 shadow-inner relative group">
                  <div
                    className="w-32 h-32 flex items-center justify-center"
                    dangerouslySetInnerHTML={{ __html: generateQRCodeSVG(tbl.qrUrl, 128) }}
                  />
                  <a
                    href={tbl.qrUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 left-2 right-2 bg-slate-900/90 text-emerald-400 text-[10px] font-mono py-1 px-2 rounded-lg truncate text-center opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1"
                  >
                    <span>{tbl.qrUrl}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                {/* URL String & Specs */}
                <div className="space-y-1 mb-4 text-xs">
                  <span className="text-[11px] font-mono text-slate-500 block truncate bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                    🔗 {tbl.qrUrl}
                  </span>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                    <span>Slug: <strong className="font-mono text-slate-800">{tbl.slug}</strong></span>
                    <span>Scans: <strong className="font-mono text-slate-800">{tbl.scansToday}</strong></span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Grid */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleCopyLink(tbl)}
                    className="py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    {copiedId === tbl.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === tbl.id ? 'Copied!' : 'Copy URL'}</span>
                  </button>

                  <button
                    onClick={() => setPrintModalTable(tbl)}
                    className="py-1.5 px-2 rounded-xl bg-slate-900 hover:bg-black text-white text-[11px] font-semibold flex items-center justify-center gap-1 transition-colors"
                  >
                    <Printer className="w-3 h-3 text-emerald-400" />
                    <span>Print Card</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-1 text-[10px]">
                  <button
                    onClick={() => handleDownloadPNG(tbl)}
                    className="py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1 font-bold"
                  >
                    <FileImage className="w-3 h-3 text-emerald-600" /> PNG
                  </button>
                  <button
                    onClick={() => handleDownloadSVG(tbl)}
                    className="py-1 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center gap-1 font-bold"
                  >
                    <FileCode className="w-3 h-3 text-emerald-600" /> SVG
                  </button>
                  <button
                    onClick={() => handleDeleteSingleTable(tbl.id)}
                    className="py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 flex items-center justify-center gap-1 font-bold"
                  >
                    <Trash2 className="w-3 h-3" /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* ONE-CLICK BULK GENERATOR MODAL */}
      <AnimatePresence>
        {isBulkGenModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[36px] p-8 max-w-lg w-full text-slate-900 border border-slate-100 shadow-2xl space-y-6 relative"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                    <span>One-Click Bulk Table Generator</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Instantly generate QR codes linked to website base URL: <strong>{baseUrl}</strong>
                  </p>
                </div>
                <button onClick={() => setIsBulkGenModalOpen(false)} className="p-2 rounded-full bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Preset Buttons */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-700 font-mono uppercase">
                  Quick Table Presets
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[10, 30, 50, 100].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => handleBulkGenerateTables(preset)}
                      className="bg-slate-900 hover:bg-emerald-600 text-white font-mono font-bold text-xs py-3 rounded-2xl transition-colors shadow-sm cursor-pointer"
                    >
                      {preset} Tables
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Input */}
              <div className="pt-2 border-t border-slate-100 space-y-3">
                <label className="block text-xs font-bold text-slate-700 font-mono uppercase">
                  Or Enter Custom Total Tables
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    min={1}
                    max={200}
                    value={bulkCountInput}
                    onChange={(e) => setBulkCountInput(parseInt(e.target.value, 10) || 1)}
                    className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-mono font-bold text-slate-900 w-full focus:outline-none focus:border-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleBulkGenerateTables(bulkCountInput)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-xl shrink-0 shadow-md cursor-pointer"
                  >
                    Generate {bulkCountInput} Tables
                  </button>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs text-emerald-900 space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" /> Auto-Generated Slugs:
                </div>
                <div className="font-mono text-[11px] text-emerald-800">
                  {baseUrl}/table/1 ... {baseUrl}/table/{bulkCountInput}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PRINT-READY STANDEE MODAL (A4, A5, A6 Paper Sizes) */}
      <AnimatePresence>
        {printModalTable && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 overflow-y-auto">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[36px] p-8 max-w-md w-full border border-slate-100 shadow-2xl text-slate-900 space-y-6 relative my-8"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900 flex items-center gap-2">
                    <Printer className="w-5 h-5 text-emerald-600" />
                    <span>Print Standee Card</span>
                  </h3>
                  <p className="text-xs text-slate-500">
                    Print-ready formatting for {printPaperSize} paper standees.
                  </p>
                </div>

                <button onClick={() => setPrintModalTable(null)} className="p-2 rounded-full bg-slate-100">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Paper Size Selector */}
              <div className="flex items-center justify-center gap-2 bg-slate-100 p-1.5 rounded-full">
                {(['A6', 'A5', 'A4'] as const).map((size) => (
                  <button
                    key={size}
                    onClick={() => setPrintPaperSize(size)}
                    className={`flex-1 py-1.5 rounded-full text-xs font-bold font-mono transition-all ${
                      printPaperSize === size ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600'
                    }`}
                  >
                    {size} Format
                  </button>
                ))}
              </div>

              {/* Printable Standee Template Card Preview */}
              <div
                id="printable-qr-card"
                className="border-4 border-[#051A24] p-8 rounded-[32px] bg-white text-center space-y-5 shadow-lg relative overflow-hidden"
              >
                <div className="border-b-2 border-slate-200 pb-4">
                  <span className="font-mono text-[11px] font-extrabold tracking-widest text-slate-400 block uppercase mb-1">
                    FITNESS JUICE BAR
                  </span>
                  <h2 className="font-serif text-3xl font-extrabold text-[#051A24]">
                    {printModalTable.tableNumber}
                  </h2>
                </div>

                <div className="p-5 bg-slate-50 border-2 border-slate-200 rounded-3xl inline-block mx-auto shadow-inner">
                  <div
                    className="w-44 h-44 flex items-center justify-center mx-auto"
                    dangerouslySetInnerHTML={{ __html: generateQRCodeSVG(printModalTable.qrUrl, 176) }}
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-[#051A24]">
                    Scan to Order
                  </h4>
                  <p className="text-xs font-semibold text-slate-600">
                    No Waiting • No Queue • Direct Self-Service
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 text-[10px] font-mono text-slate-400 truncate">
                  {printModalTable.qrUrl}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={triggerPrintWindow}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print {printPaperSize} Standee Now</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminQRTablesView;
