// Cria o cliente que será usado pelos arquivos de rotas para acessar o Supabase.
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Configure SUPABASE_URL e SUPABASE_ANON_KEY no arquivo .env.");
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
