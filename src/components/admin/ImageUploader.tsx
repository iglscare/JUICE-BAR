import React, { useState, useRef, useEffect } from 'react';
import {
  UploadCloud,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Link,
  Copy,
  Check,
  RefreshCw,
  Database,
  Key,
  FolderPlus,
  X
} from 'lucide-react';
import {
  uploadImageToSupabase,
  getSupabaseConfig,
  saveSupabaseConfig,
  DEFAULT_BUCKET_NAME,
  UploadResult
} from '../../lib/supabase';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  bucketName?: string;
  label?: string;
  className?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  value,
  onChange,
  bucketName = DEFAULT_BUCKET_NAME,
  label = 'Product Image Asset',
  className = '',
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState<UploadResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [showConfig, setShowConfig] = useState(false);

  // Config form state
  const config = getSupabaseConfig();
  const [supabaseUrl, setSupabaseUrl] = useState(config.url);
  const [supabaseKey, setSupabaseKey] = useState(config.anonKey);
  const [activeBucket, setActiveBucket] = useState(config.bucketName || bucketName);
  const [savedMessage, setSavedMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const currentConfig = getSupabaseConfig();
    setSupabaseUrl(currentConfig.url);
    setSupabaseKey(currentConfig.anonKey);
    setActiveBucket(currentConfig.bucketName);
  }, []);

  const handleFileChange = async (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      alert('Please select a valid image file (PNG, JPG, WEBP, SVG, GIF)');
      return;
    }

    setIsUploading(true);
    setUploadStatus(null);

    try {
      const result = await uploadImageToSupabase(file, activeBucket);
      setUploadStatus(result);
      onChange(result.publicUrl);
    } catch (err: any) {
      console.error('Image upload failed:', err);
      setUploadStatus({
        success: false,
        publicUrl: value,
        bucket: activeBucket,
        filePath: '',
        isMock: true,
        message: err.message || 'Failed to upload image'
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleCopyUrl = () => {
    if (!value) return;
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    saveSupabaseConfig(supabaseUrl, supabaseKey, activeBucket);
    setSavedMessage('Supabase storage config updated!');
    setTimeout(() => setSavedMessage(null), 3000);
    setShowConfig(false);
  };

  const currentConfig = getSupabaseConfig();

  return (
    <div className={`space-y-3 ${className}`}>
      {/* Header Label */}
      <div className="flex items-center justify-between">
        <label className="block text-slate-700 font-bold text-xs flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5 text-emerald-600" />
          <span>{label}</span>
        </label>
      </div>

      {/* Supabase Storage Settings Collapsible */}
      {showConfig && (
        <div className="p-4 bg-slate-900 text-white rounded-2xl text-xs space-y-3 shadow-lg border border-slate-800 animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold flex items-center gap-2 text-emerald-400">
              <Database className="w-4 h-4" />
              <span>Supabase Storage Bucket Configuration</span>
            </span>
            <button
              type="button"
              onClick={() => setShowConfig(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-slate-400 text-[11px]">
            Directly upload product photos to your Supabase storage bucket. If the bucket doesn't exist, it will be automatically created with public access.
          </p>

          <form onSubmit={handleSaveConfig} className="space-y-2.5">
            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                Storage Bucket Name
              </label>
              <div className="relative">
                <FolderPlus className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={activeBucket}
                  onChange={(e) => setActiveBucket(e.target.value)}
                  placeholder="juice-products"
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-9 pr-3 py-1.5 text-xs text-emerald-300 font-mono focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                VITE_SUPABASE_URL
              </label>
              <input
                type="text"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
                placeholder="https://your-project.supabase.co"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-300 mb-1">
                VITE_SUPABASE_ANON_KEY
              </label>
              <input
                type="password"
                value={supabaseKey}
                onChange={(e) => setSupabaseKey(e.target.value)}
                placeholder="eyJhbGciOiJIUzI1NiIsIn..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs font-mono text-white focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-mono">
                {currentConfig.isConfigured ? '🟢 Supabase Active' : '🟡 Offline Local Mode'}
              </span>
              <button
                type="submit"
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs transition-colors"
              >
                Save Supabase Credentials
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Drag & Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-4 transition-all duration-200 ${
          dragActive
            ? 'border-emerald-500 bg-emerald-50/80 scale-[1.01]'
            : isUploading
            ? 'border-emerald-400 bg-emerald-50/30'
            : value
            ? 'border-slate-200 bg-slate-50/50 hover:border-emerald-300'
            : 'border-slate-300 bg-slate-50 hover:border-emerald-400 hover:bg-emerald-50/20'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileChange(e.target.files[0]);
            }
          }}
        />

        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Thumbnail preview */}
          {value ? (
            <div className="relative group shrink-0">
              <img
                src={value}
                alt="Product preview"
                className="w-20 h-20 rounded-xl object-cover border border-slate-200 bg-white shadow-sm"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-1.5 rounded-full bg-white text-slate-900 hover:scale-110 transition-transform shadow"
                  title="Replace image"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <UploadCloud className="w-8 h-8 text-emerald-600 animate-bounce" />
            </div>
          )}

          {/* Upload Details / Action */}
          <div className="flex-1 text-center sm:text-left space-y-2">
            <div>
              <h5 className="font-bold text-slate-900 text-xs flex items-center justify-center sm:justify-start gap-1.5">
                {isUploading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
                    <span>Uploading image to Supabase storage...</span>
                  </>
                ) : (
                  <>
                    <span>Drag & drop image file here</span>
                    <span className="text-slate-400 font-normal">or</span>
                  </>
                )}
              </h5>
              <p className="text-[11px] text-slate-500">
                Supports PNG, JPG, WEBP, SVG up to 10MB (Stored in <strong className="font-mono text-slate-700">{activeBucket}</strong>)
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <button
                type="button"
                disabled={isUploading}
                onClick={() => fileInputRef.current?.click()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                {isUploading ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <UploadCloud className="w-3.5 h-3.5" />
                )}
                <span>{value ? 'Upload New Image' : 'Select Image File'}</span>
              </button>

              {value && (
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium text-xs px-3 py-2 rounded-xl flex items-center gap-1.5 transition-colors"
                  title="Copy URL"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                  <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Manual Direct Image URL input */}
      <div className="relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Link className="w-3.5 h-3.5" />
        </div>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://... or /cold_press_elixir.png"
          className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 font-mono focus:outline-none focus:border-emerald-500"
        />
      </div>

      {/* Upload Feedback Banner */}
      {uploadStatus && (
        <div
          className={`p-2.5 rounded-xl text-xs flex items-center justify-between gap-2 border ${
            uploadStatus.success && !uploadStatus.isMock
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <div className="flex items-center gap-2 overflow-hidden">
            {uploadStatus.success && !uploadStatus.isMock ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span className="truncate text-[11px]">
              {uploadStatus.message}
            </span>
          </div>

          <span className="text-[10px] font-mono shrink-0 px-2 py-0.5 rounded-md bg-white/80 border border-slate-200">
            Bucket: {uploadStatus.bucket}
          </span>
        </div>
      )}

      {savedMessage && (
        <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800 text-xs font-bold text-center animate-fade-in">
          {savedMessage}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
