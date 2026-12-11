import { createClient } from '@supabase/supabase-js';

// clean the URL: remove spaces, quotes, a trailing slash, and a stray /rest/v1
const url = (process.env.REACT_APP_SUPABASE_URL || '')
  .trim()
  .replace(/^["']|["']$/g, '')
  .replace(/\/rest\/v1\/?$/, '')
  .replace(/\/+$/, '');

const key = (process.env.REACT_APP_SUPABASE_ANON_KEY || '')
  .trim()
  .replace(/^["']|["']$/g, '');

console.log('SUPABASE URL USED:', JSON.stringify(url), '| key length:', key.length);

export const supabase = createClient(url, key);