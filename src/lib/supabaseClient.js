import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bsvulcxpocjxsryrbvne.supabase.co';
const supabaseKey = 'sb_publishable_pMesvSOH8-ExGae9mZvRPw_6GlBG_Bg'; // Modern publishable key

export const supabase = createClient(supabaseUrl, supabaseKey);
