import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface MobilePhone {
  'Model Name': string;
  'Company Name': string;
  'Mobile Weight': string;
  'RAM': string;
  'Front Camera': string;
  'Back Camera': string;
  'Processor': string;
  'Battery Capacity': string;
  'Screen Size': string;
  'Launched Price (India)': string;
  'Launched Price (China)': string;
  'Launched Price (USA)': string;
  'Launched Price (Dubai)': string;
  'Launched Year': number;
}
