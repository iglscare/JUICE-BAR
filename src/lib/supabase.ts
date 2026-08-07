import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Configuration keys stored in LocalStorage for admin override
const LOCAL_STORAGE_URL_KEY = 'fjb_supabase_url';
const LOCAL_STORAGE_ANON_KEY = 'fjb_supabase_anon_key';
const LOCAL_STORAGE_BUCKET_KEY = 'fjb_supabase_bucket';

export const DEFAULT_BUCKET_NAME = 'juice-products';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
  bucketName: string;
  isConfigured: boolean;
}

/**
 * Get active Supabase configuration from Env or LocalStorage
 */
export function getSupabaseConfig(): SupabaseConfig {
  const envUrl = import.meta.env.VITE_SUPABASE_URL || '';
  const envKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

  const storedUrl = localStorage.getItem(LOCAL_STORAGE_URL_KEY) || '';
  const storedKey = localStorage.getItem(LOCAL_STORAGE_ANON_KEY) || '';
  const storedBucket = localStorage.getItem(LOCAL_STORAGE_BUCKET_KEY) || DEFAULT_BUCKET_NAME;

  const url = storedUrl || envUrl;
  const anonKey = storedKey || envKey;

  const isPlaceholder = 
    !url || 
    !anonKey || 
    url.includes('your-project.supabase.co') || 
    anonKey.includes('your_supabase_anon_key_here');

  return {
    url,
    anonKey,
    bucketName: storedBucket,
    isConfigured: !isPlaceholder
  };
}

/**
 * Save custom Supabase credentials to LocalStorage
 */
export function saveSupabaseConfig(url: string, anonKey: string, bucketName: string = DEFAULT_BUCKET_NAME) {
  localStorage.setItem(LOCAL_STORAGE_URL_KEY, url.trim());
  localStorage.setItem(LOCAL_STORAGE_ANON_KEY, anonKey.trim());
  localStorage.setItem(LOCAL_STORAGE_BUCKET_KEY, bucketName.trim());
}

/**
 * Get initialized Supabase Client
 */
export function getSupabaseClient(): SupabaseClient | null {
  const config = getSupabaseConfig();
  if (!config.isConfigured) {
    return null;
  }
  try {
    return createClient(config.url, config.anonKey);
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
    return null;
  }
}

/**
 * Ensure storage bucket exists in Supabase, creating it if public permission allows
 */
export async function ensureStorageBucketExists(
  client: SupabaseClient, 
  bucketName: string = DEFAULT_BUCKET_NAME
): Promise<boolean> {
  try {
    const { data: bucket, error: getError } = await client.storage.getBucket(bucketName);
    
    if (bucket && !getError) {
      return true;
    }

    // Try creating public bucket
    const { error: createError } = await client.storage.createBucket(bucketName, {
      public: true,
      allowedMimeTypes: ['image/png', 'image/jpeg', 'image/webp', 'image/gif', 'image/svg+xml'],
      fileSizeLimit: 10485760 // 10MB
    });

    if (createError) {
      console.warn(`Could not create bucket '${bucketName}':`, createError.message);
      // Attempting to list buckets as fallback check
      const { data: buckets } = await client.storage.listBuckets();
      return buckets?.some(b => b.name === bucketName) ?? false;
    }

    return true;
  } catch (err) {
    console.warn('Error verifying/creating storage bucket:', err);
    return false;
  }
}

export interface UploadResult {
  success: boolean;
  publicUrl: string;
  bucket: string;
  filePath: string;
  isMock: boolean;
  message?: string;
}

/**
 * Directly upload an image file to Supabase Storage bucket with auto bucket creation & fallback
 */
export async function uploadImageToSupabase(
  file: File,
  customBucket?: string
): Promise<UploadResult> {
  const config = getSupabaseConfig();
  const bucketName = customBucket || config.bucketName || DEFAULT_BUCKET_NAME;
  const client = getSupabaseClient();

  // Sanitize filename
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const timestamp = Date.now();
  const filePath = `products/${timestamp}-${cleanName}`;

  if (client) {
    try {
      // 1. Auto-create/verify bucket
      await ensureStorageBucketExists(client, bucketName);

      // 2. Upload file to Supabase Storage
      const { data, error } = await client.storage
        .from(bucketName)
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: true
        });

      if (error) {
        throw error;
      }

      // 3. Get Public URL
      const { data: publicUrlData } = client.storage
        .from(bucketName)
        .getPublicUrl(filePath);

      return {
        success: true,
        publicUrl: publicUrlData.publicUrl,
        bucket: bucketName,
        filePath,
        isMock: false,
        message: `Successfully uploaded to Supabase bucket '${bucketName}'`
      };
    } catch (err: any) {
      console.error('Supabase upload failed, using local preview fallback:', err);
      // Fallback to local Data URL preview if Supabase returns permission or setup error
      const dataUrl = await fileToDataUrl(file);
      return {
        success: true,
        publicUrl: dataUrl,
        bucket: bucketName,
        filePath,
        isMock: true,
        message: `Upload warning: ${err.message || 'Supabase storage error'}. Saved local preview.`
      };
    }
  }

  // Fallback when Supabase credentials are missing/placeholder
  const dataUrl = await fileToDataUrl(file);
  return {
    success: true,
    publicUrl: dataUrl,
    bucket: bucketName,
    filePath,
    isMock: true,
    message: 'Supabase credentials not configured in .env. Generated local preview data URL.'
  };
}

/**
 * Convert File to Data URL for instant offline preview fallback
 */
function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
