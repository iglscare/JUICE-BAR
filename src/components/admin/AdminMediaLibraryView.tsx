import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MediaAsset } from '../../types';
import {
  UploadCloud,
  Image,
  Film,
  Box,
  Copy,
  Check,
  Trash2,
  Search,
  Filter,
  Eye,
  X,
  Database
} from 'lucide-react';
import { ImageUploader } from './ImageUploader';

interface AdminMediaLibraryViewProps {
  assets: MediaAsset[];
  onUploadAsset: (asset: MediaAsset) => void;
  onDeleteAsset: (assetId: string) => void;
}

export const AdminMediaLibraryView: React.FC<AdminMediaLibraryViewProps> = ({
  assets,
  onUploadAsset,
  onDeleteAsset,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [previewAsset, setPreviewAsset] = useState<MediaAsset | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');

  const filteredAssets = assets.filter((a) => {
    const matchesSearch = a.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || a.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveUploadedAsset = () => {
    if (!uploadedUrl) return;
    const newAsset: MediaAsset = {
      id: `media-${Date.now()}`,
      name: `supabase_asset_${Date.now().toString().slice(-4)}.png`,
      url: uploadedUrl,
      type: 'image',
      size: '1.8 MB',
      dimensions: '1200x1200',
      uploadedAt: new Date().toISOString().split('T')[0],
      category: 'Products',
    };
    onUploadAsset(newAsset);
    setUploadedUrl('');
    setIsUploadModalOpen(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Media Asset Library & CDN Management
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              {assets.length} Files
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Store product photography, 3D renders, video banners, and promotional artwork directly in Supabase Storage.
          </p>
        </div>

        <button
          onClick={() => setIsUploadModalOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-3 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload to Supabase Storage</span>
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search media assets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {['all', 'Products', '3D Scans', 'Marketing', 'Video'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat === 'all' ? 'All Assets' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Media Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAssets.map((asset) => (
          <motion.div
            key={asset.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[24px] p-4 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between space-y-3 group hover:border-emerald-200 transition-all"
          >
            <div className="relative aspect-square rounded-2xl bg-slate-50 overflow-hidden flex items-center justify-center border border-slate-100">
              {asset.type === 'video' ? (
                <video src={asset.url} className="w-full h-full object-cover" />
              ) : (
                <img src={asset.url} alt={asset.name} className="w-full h-full object-cover" />
              )}

              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <button
                  onClick={() => setPreviewAsset(asset)}
                  className="p-2 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-md transition-transform hover:scale-110"
                  title="Preview asset"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDeleteAsset(asset.id)}
                  className="p-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-md transition-transform hover:scale-110"
                  title="Delete asset"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <span className="absolute top-2 left-2 text-[10px] font-mono font-bold bg-white/90 text-slate-800 px-2 py-0.5 rounded-full shadow-sm">
                {asset.category}
              </span>
            </div>

            <div>
              <h4 className="font-mono text-xs font-bold text-slate-900 truncate" title={asset.name}>
                {asset.name}
              </h4>
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>{asset.size}</span>
                <span>{asset.uploadedAt}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => handleCopyLink(asset.url, asset.id)}
                className="w-full text-xs text-slate-600 font-bold hover:text-emerald-600 flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-slate-50 hover:bg-emerald-50 transition-colors"
              >
                {copiedId === asset.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-600">Copied URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* UPLOAD MODAL */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 max-w-lg w-full border border-slate-100 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Database className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-serif text-lg font-bold text-slate-900">
                    Upload to Supabase Storage Bucket
                  </h3>
                </div>
                <button
                  onClick={() => setIsUploadModalOpen(false)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <ImageUploader
                value={uploadedUrl}
                onChange={setUploadedUrl}
                bucketName="juice-products"
                label="Select media asset file"
              />

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="px-4 py-2 rounded-full bg-slate-100 text-slate-700 font-bold hover:bg-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={!uploadedUrl}
                  onClick={handleSaveUploadedAsset}
                  className="px-5 py-2 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-md disabled:opacity-50"
                >
                  Add to Media Library
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PREVIEW MODAL */}
      <AnimatePresence>
        {previewAsset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 max-w-xl w-full border border-slate-100 shadow-2xl relative space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="font-mono text-sm font-bold text-slate-900">
                  {previewAsset.name}
                </h3>
                <button
                  onClick={() => setPreviewAsset(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="w-full max-h-96 rounded-2xl bg-black overflow-hidden flex items-center justify-center">
                {previewAsset.type === 'video' ? (
                  <video src={previewAsset.url} controls autoPlay className="max-h-96 w-auto" />
                ) : (
                  <img src={previewAsset.url} alt={previewAsset.name} className="max-h-96 w-auto object-contain" />
                )}
              </div>

              <div className="flex justify-between items-center text-xs font-mono text-slate-600">
                <span>Category: {previewAsset.category}</span>
                <span>Size: {previewAsset.size}</span>
                <span>Dimensions: {previewAsset.dimensions}</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default AdminMediaLibraryView;
