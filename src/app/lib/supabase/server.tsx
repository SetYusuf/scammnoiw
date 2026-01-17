import { createClient } from "@supabase/supabase-js";

let supabaseServerInstance: ReturnType<typeof createClient> | null = null;

function initSupabaseServer() {
  if (supabaseServerInstance) return supabaseServerInstance;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Set them in Vercel/your environment variables."
    );
  }

  supabaseServerInstance = createClient(url, serviceRoleKey);
  return supabaseServerInstance;
}

export const supabaseServer = new Proxy({} as ReturnType<typeof createClient>, {
  get(_target, prop) {
    return (initSupabaseServer() as any)[prop];
  },
}) as ReturnType<typeof createClient>;
