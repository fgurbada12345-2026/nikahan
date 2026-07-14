import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type PartyType = 'Pihak Pria' | 'Ortu Pihak Pria' | 'Pihak Wanita' | 'Ortu Pihak Wanita';

// GET all guests
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('guests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json(data || []);
  } catch (error) {
    console.error('Error fetching guests:', error);
    return NextResponse.json(
      { error: 'Gagal mengambil data' },
      { status: 500 }
    );
  }
}

// POST new guest
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, party } = body;

    if (!name || !party) {
      return NextResponse.json(
        { error: 'Nama dan Pihak wajib diisi' },
        { status: 400 }
      );
    }

    // Check if name already exists
    const { data: existing } = await supabase
      .from('guests')
      .select('id')
      .eq('name', name)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: 'Nama sudah terdaftar' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('guests')
      .insert([{ name, party }])
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (error) {
    console.error('Error creating guest:', error);
    return NextResponse.json(
      { error: 'Gagal menyimpan data' },
      { status: 500 }
    );
  }
}

// PUT update guest
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, party } = body;

    if (!id || !name || !party) {
      return NextResponse.json(
        { error: 'Data tidak lengkap' },
        { status: 400 }
      );
    }

    // Check if name already exists (excluding current)
    const { data: existing } = await supabase
      .from('guests')
      .select('id')
      .eq('name', name)
      .neq('id', id)
      .single();

    if (existing) {
      return NextResponse.json(
        { error: 'Nama sudah terdaftar' },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from('guests')
      .update({ name, party })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error updating guest:', error);
    return NextResponse.json(
      { error: 'Gagal update data' },
      { status: 500 }
    );
  }
}

// DELETE guest
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'ID tidak ditemukan' },
        { status: 400 }
      );
    }

    const { error } = await supabase
      .from('guests')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return NextResponse.json({ message: 'Data berhasil dihapus' });
  } catch (error) {
    console.error('Error deleting guest:', error);
    return NextResponse.json(
      { error: 'Gagal menghapus data' },
      { status: 500 }
    );
  }
}
