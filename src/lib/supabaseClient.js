import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://caqxrvrqmygdubinzarv.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNhcXhydnJxbXlnZHViaW56YXJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4MjkxODQsImV4cCI6MjA3NzQwNTE4NH0.7nrlYwHvdZwETRXzG7pW-F5yibhUGhCjuQTxrzENSS0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
