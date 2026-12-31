import { useState, useRef } from 'react';
import toast from 'react-hot-toast';
import { UploadCloud, Loader2, Image as ImageIcon, X } from 'lucide-react';
import { uploadMediaFile } from '../../lib/dataService';
import { isSupabaseConfigured, STORAGE_BUCKET } from '../../lib/supabaseClient';

export function MediaUploader({
  value,
  onChange,
  folder = 'projects',
  label = 'Cover Image',
}) {
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef(null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 6 * 1024 * 1024) {
      toast.error('Image must be smaller than 6 MB.');
      return;
    }

    if (!isSupabaseConfigured) {
      toast.error('Connect Supabase in .env to upload to project-media storage.');
      return;
    }

    setUploading(true);
    try {
      const publicUrl = await uploadMediaFile(file, folder);
      onChange(publicUrl);
      toast.success(`Uploaded to ${STORAGE_BUCKET} bucket.`);
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Image upload failed. Check bucket policies.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
        {label}
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-[180px_1fr]">
        {/* Preview box */}
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border border-[#E6E6E1] bg-[#F5F5F2]">
          {value ? (
            <>
              <img
                src={value}
                alt="Media preview"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onChange('')}
                className="absolute top-1.5 right-1.5 flex h-6 w-6 cursor-pointer items-center justify-center bg-[#F5F5F2]/85 text-[#1A1A1A] hover:bg-[#F5A623] hover:text-[#1A1A1A]"
                title="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <ImageIcon className="h-6 w-6 text-[#646863]" />
          )}
        </div>

        {/* Upload + URL fallback */}
        <div className="flex flex-col justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 border border-[#E6E6E1] bg-[#F5F5F2] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] transition-colors hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#1A1A1A] disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <UploadCloud className="h-3.5 w-3.5" />
                  Upload to Storage
                </>
              )}
            </button>
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#646863]">
              Bucket: {STORAGE_BUCKET}
            </span>
          </div>

          <input
            type="url"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Or paste an image URL (https://...)"
            className="editorial-input py-2 text-[13px]"
          />
        </div>
      </div>
    </div>
  );
}
