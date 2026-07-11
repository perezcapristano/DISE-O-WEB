// supabase-config.js
const SUPABASE_URL = "https://twsropiwcknxnytgcxvi.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR3c3JvcGl3Y2tueG55dGdjeHZpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMxODM1NjUsImV4cCI6MjA5ODc1OTU2NX0.yHIXFHLHOCHS7K5phYc8CCMJX_G5ETZQ_dvlcR903pg";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);