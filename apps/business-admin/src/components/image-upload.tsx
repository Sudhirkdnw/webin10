'use client';

import React, { useState, useRef } from 'react';
import { Upload, X, Check, Image as ImageIcon, Loader2 } from 'lucide-react';
import { getApiBaseUrl } from '@/lib/api';

interface ImageUploadProps {
  value?: string | null;
  onChange: (url: string) => void;
  label?: string;
  helperText?: string;
  shape?: 'circle' | 'square' | 'banner';
  folder?: string;
  maxSizeMb?: number;
}

export function ImageUpload({
  value,
  onChange,
  label = 'Upload Image',
  helperText = 'PNG, JPG, WEBP or GIF up to 5MB',
  shape = 'square',
  folder = 'general',
  maxSizeMb = 5,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const API_BASE = getApiBaseUrl();

  const handleFileProcess = async (file: File) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WEBP, GIF, SVG).');
      return;
    }

    if (file.size > maxSizeMb * 1024 * 1024) {
      setError(`File size exceeds maximum ${maxSizeMb}MB limit.`);
      return;
    }

    setError(null);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await fetch(`${API_BASE}/uploads/image?folder=${encodeURIComponent(folder)}`, {
        method: 'POST',
        body: formData,
      });

      const json = await res.json();
      const uploadedUrl = json.data?.url || json.url;
      if (uploadedUrl) {
        onChange(uploadedUrl);
      } else {
        // Fallback to Base64 Data URL if server upload endpoint encounters an issue
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            onChange(reader.result);
          }
        };
        reader.readAsDataURL(file);
      }
    } catch (err: any) {
      console.warn('Direct upload failed, falling back to local data URL:', err);
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          onChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileProcess(file);
    }
  };

  return (
    <div className="space-y-1.5">
      {label && <label className="block text-xs font-bold text-slate-700">{label}</label>}

      <div className="flex items-center gap-4">
        {/* Preview Container */}
        {value ? (
          <div className="relative group shrink-0">
            <div
              className={`overflow-hidden border-2 border-slate-200 bg-slate-100 flex items-center justify-center shadow-xs transition-all group-hover:border-indigo-400 ${
                shape === 'circle'
                  ? 'w-16 h-16 rounded-full'
                  : shape === 'banner'
                  ? 'w-32 h-16 rounded-xl'
                  : 'w-16 h-16 rounded-2xl'
              }`}
            >
              <img
                src={value}
                alt="Uploaded preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/100x100?text=Image';
                }}
              />
            </div>
            <button
              type="button"
              onClick={() => onChange('')}
              className="absolute -top-1.5 -right-1.5 p-1 bg-rose-600 hover:bg-rose-700 text-white rounded-full shadow-md transition-all cursor-pointer"
              title="Remove image"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <div
            className={`overflow-hidden border-2 border-dashed border-slate-300 bg-slate-50 flex items-center justify-center text-slate-400 shrink-0 ${
              shape === 'circle'
                ? 'w-16 h-16 rounded-full'
                : shape === 'banner'
                ? 'w-32 h-16 rounded-xl'
                : 'w-16 h-16 rounded-2xl'
            }`}
          >
            <ImageIcon className="w-6 h-6" />
          </div>
        )}

        {/* Upload Action / Dropzone */}
        <div className="flex-1 min-w-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleInputChange}
          />

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border border-dashed rounded-xl p-3 text-center cursor-pointer transition-all ${
              dragOver
                ? 'border-indigo-500 bg-indigo-50/60'
                : 'border-slate-300 hover:border-indigo-400 hover:bg-slate-50/80 bg-white'
            }`}
          >
            {uploading ? (
              <div className="flex items-center justify-center gap-2 py-1 text-xs font-bold text-indigo-600">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Uploading to Cloud...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 py-0.5">
                <Upload className="w-4 h-4 text-slate-500" />
                <span className="text-xs font-bold text-slate-700">
                  {value ? 'Click to Change Photo' : 'Click or Drag & Drop Photo'}
                </span>
              </div>
            )}
            <p className="text-[10px] text-slate-400 mt-0.5">{helperText}</p>
          </div>
        </div>
      </div>

      {error && <p className="text-[11px] font-semibold text-rose-600">{error}</p>}
    </div>
  );
}
