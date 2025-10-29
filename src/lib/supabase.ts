import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://bebmdmpumztvsgxwxeqp.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJlYm1kbXB1bXp0dnNneHd4ZXFwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4MzA4NzYsImV4cCI6MjA3NjQwNjg3Nn0.nQIhQxSWaAhyL-PEvt_iWn9Emuev5IPX59V053EPXKU";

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
