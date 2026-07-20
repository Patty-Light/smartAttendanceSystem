import "react-native-url-polyfill/auto";
import {createClient} from "@supabase/supabase-js";
import AsyncStorage from "@react-native-async-storage/async-storage";

const supabaseUrl = "https://dwmqpuytywrywhgzcpcv.supabase.co";
const supabaseKey = "sb_publishable_QDRS85Kcfz70dsqa5fW1zg_DzQagT0R";


export const supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
    }
})


