import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { createSupabaseServerClient } from "../../../../lib/supabase/server";

export async function POST(request) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

  if (!serviceRoleKey) {
    return NextResponse.json(
      {
        error:
          "Server configuration missing: SUPABASE_SERVICE_ROLE_KEY.",
      },
      { status: 500 }
    );
  }

  const supabaseServer = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabaseServer.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data: owner } = await supabaseServer
    .from("admin_users")
    .select("role,active")
    .eq("email", user.email)
    .eq("active", true)
    .maybeSingle();

  if (!owner || owner.role !== "owner") {
    return NextResponse.json({ error: "Owner access required." }, { status: 403 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const role = body.role === "owner" ? "owner" : "admin";

  if (!name || !email || !password) {
    return NextResponse.json(
      { error: "Name, email and password are required." },
      { status: 400 }
    );
  }

  if (password.length < 8) {
    return NextResponse.json(
      { error: "Password must contain at least 8 characters." },
      { status: 400 }
    );
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });

  const { data: authData, error: authError } =
    await adminClient.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: { name, role },
    });

  if (authError) {
    return NextResponse.json({ error: authError.message }, { status: 400 });
  }

  const { error: allowlistError } = await adminClient
    .from("admin_users")
    .upsert(
      {
        email,
        name,
        role,
        active: true,
      },
      { onConflict: "email" }
    );

  if (allowlistError) {
    await adminClient.auth.admin.deleteUser(authData.user.id);
    return NextResponse.json({ error: allowlistError.message }, { status: 400 });
  }

  return NextResponse.json({
    success: true,
    user: { name, email, role },
  });
}

export async function DELETE(request) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!serviceRoleKey) {
    return NextResponse.json(
      { error: "Server configuration missing: SUPABASE_SERVICE_ROLE_KEY." },
      { status: 500 }
    );
  }

  const supabaseServer = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabaseServer.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data: owner } = await supabaseServer
    .from("admin_users")
    .select("role,active")
    .eq("email", user.email)
    .eq("active", true)
    .maybeSingle();

  if (!owner || owner.role !== "owner") {
    return NextResponse.json({ error: "Owner access required." }, { status: 403 });
  }

  const { email } = await request.json();
  const normalizedEmail = String(email || "").trim().toLowerCase();

  if (!normalizedEmail) {
    return NextResponse.json({ error: "Email is required." }, { status: 400 });
  }
  if (normalizedEmail === "moinkj33@gmail.com") {
    return NextResponse.json(
      { error: "The primary owner account cannot be removed." },
      { status: 400 }
    );
  }

  const adminClient = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    serviceRoleKey,
    {
      auth: { autoRefreshToken: false, persistSession: false },
    }
  );

  const { data: authUsers } = await adminClient.auth.admin.listUsers();
  const authUser = authUsers?.users?.find(
    (item) => item.email?.toLowerCase() === normalizedEmail
  );

  if (authUser) {
    await adminClient.auth.admin.deleteUser(authUser.id);
  }

  const { error } = await adminClient
    .from("admin_users")
    .delete()
    .eq("email", normalizedEmail);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
