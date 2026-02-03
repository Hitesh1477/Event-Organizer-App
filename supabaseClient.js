import { createClient } from '@supabase/supabase-js';

// 🔹 Replace with your actual Supabase project details
const SUPABASE_URL = 'https://dmrgqjwymsofnudqhkqm.supabase.co'; 
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRtcmdxand5bXNvZm51ZHFoa3FtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEzNTg3NTAsImV4cCI6MjA1NjkzNDc1MH0.A0rCXIgEALBwXu7ssipZXKNHD2PQAhQsuJnR_NQAlkQ'; 

// Initialize Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
