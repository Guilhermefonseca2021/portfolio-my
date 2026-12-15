import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

type SessionUser = {
  id: string;
  email: string | null;
};

async function createSessionClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        async get(name: string) {
          return (await cookieStore).get(name)?.value;
        },
        async set(name: string, value: string, options: CookieOptions) {
          try {
            (await cookieStore).set({ name, value, ...options });
          } catch {
            // Ignored in Server Component context.
          }
        },
        async remove(name: string, options: CookieOptions) {
          try {
            (await cookieStore).set({ name, value: "", ...options });
          } catch {
            // Ignored in Server Component context.
          }
        },
      },
    }
  );
}

export async function getSession() {
  const supabase = await createSessionClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    return { user: null, session: null };
  }

  return {
    user: {
      id: session.user.id,
      email: session.user.email ?? null,
    },
    session,
  };
}

export async function isAdmin(userId: string): Promise<boolean> {
  const supabase = await createSessionClient();
  const { data, error } = await supabase
    .from("admin_users")
    .select("id")
    .eq("id", userId)
    .single();

  if (error || !data) {
    return false;
  }

  return true;
}

export async function getAdminSession(): Promise<SessionUser | null> {
  const { user } = await getSession();

  if (!user) {
    return null;
  }

  const admin = await isAdmin(user.id);

  if (!admin) {
    return null;
  }

  return user;
}
