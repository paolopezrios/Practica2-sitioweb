const SUPABASE_URL = "https://lgwdylonbfnkswpajtyt.supabase.co";
const SUPABASE_KEY = "sb_publishable_lngAfJShOudAsQRKPdWSzg_UB5okxky";

const res = await fetch(${SUPABASE_URL}/rest/v1/leads, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "apikey": SUPABASE_KEY,
    "Authorization": Bearer ${SUPABASE_KEY},
    "Prefer": "return=minimal"
  },
  body: JSON.stringify({ nombre, correo })
});