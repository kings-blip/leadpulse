import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://rkldrgvcfnhqhtmrabhj.supabase.co'
const SUPABASE_KEY = 'sb_publishable_Fh9cd_UHOn17AmJoRpZywA_Vo0iKVwR'

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY)