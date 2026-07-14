//File: app/api/auth/guest-login/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export async function POST(request: Request) {
  try {
    const { password } = await request.json();

    if (!password) {
      return NextResponse.json(
        { error: 'Password wajib diisi' },
        { status: 400 }
      );
    }

    // Cek guest password di database
    const { data, error } = await supabase
      .from('guest_password')
      .select('password')
      .single();

    if (error) {
      return NextResponse.json(
        { error: 'Gagal verifikasi' },
        { status: 500 }
      );
    }

    if (data.password === password) {
      return NextResponse.json({ success: true });
    }

    return NextResponse.json(
      { error: 'Password salah' },
      { status: 401 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Terjadi kesalahan' },
      { status: 500 }
    );
  }
}