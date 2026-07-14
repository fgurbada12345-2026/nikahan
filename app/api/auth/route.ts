//File: app/api/auth/route.ts
import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { AdminCredentials, GuestPassword } from '@/types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// GET - Ambil credentials
export async function GET() {
  try {
    // Ambil admin credentials
    const { data: adminData, error: adminError } = await supabase
      .from('admin_credentials')
      .select('username, password')
      .single();

    if (adminError) throw adminError;

    // Ambil guest password
    const { data: guestData, error: guestError } = await supabase
      .from('guest_password')
      .select('password')
      .single();

    if (guestError) throw guestError;

    return NextResponse.json({
      admin: adminData,
      guest: guestData
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal mengambil data' },
      { status: 500 }
    );
  }
}

// POST - Update credentials
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { type, username, password } = body;

    if (type === 'admin') {
      // Update admin credentials
      const { error } = await supabase
        .from('admin_credentials')
        .upsert({ id: 1, username, password })
        .eq('id', 1);

      if (error) throw error;
      return NextResponse.json({ message: 'Admin credentials updated' });
    }

    if (type === 'guest') {
      // Update guest password
      const { error } = await supabase
        .from('guest_password')
        .upsert({ id: 1, password })
        .eq('id', 1);

      if (error) throw error;
      return NextResponse.json({ message: 'Guest password updated' });
    }

    return NextResponse.json(
      { error: 'Invalid type' },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: 'Gagal update data' },
      { status: 500 }
    );
  }
}