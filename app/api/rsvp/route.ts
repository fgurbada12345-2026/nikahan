// app/api/rsvp/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { createServerClient } from '@/lib/supabase/server';
import { z } from 'zod';

// ✅ Update schema sesuai dengan form
const rsvpSchema = z.object({
  name: z.string().min(2, 'Nama minimal 2 karakter'),
  attendance: z.enum(['hadir', 'tidak_hadir']),
  wishes: z.string().optional(), // ← Ganti dari 'message'
  phoneNumber: z.string().optional(), // ← Tambahkan
  couple: z.string()
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    console.log('📥 Received data:', body);
    
    // Validasi
    const validation = rsvpSchema.safeParse(body);
    if (!validation.success) {
      console.error('❌ Validation failed:', validation.error);
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validasi gagal',
          details: validation.error.flatten().fieldErrors 
        },
        { status: 400 }
      );
    }

    const data = validation.data;

    // Check environment variables
    console.log('🔍 Checking env vars:');
    console.log('- SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Set' : '❌ Missing');
    console.log('- SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Missing');

    // Create client
    const supabase = createServerClient();
    console.log('✅ Supabase client created');

    // Insert data - sesuaikan dengan struktur tabel
    console.log('📝 Attempting to insert...');
    const { data: result, error } = await supabase
      .from('rsvps')
      .insert({
        couple_slug: data.couple,
        guest_name: data.name, // ← nama field di tabel
        attendance: data.attendance,
        wishes: data.wishes || null, // ← kirim wishes
        phone_number: data.phoneNumber || null, // ← kirim phone_number
        created_at: new Date().toISOString()
      })
      .select();

    if (error) {
      console.error('❌ Database error details:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code
      });
      
      return NextResponse.json(
        { 
          success: false, 
          error: 'Gagal menyimpan data',
          details: process.env.NODE_ENV === 'development' ? error.message : undefined
        },
        { status: 500 }
      );
    }

    console.log('✅ Successfully inserted:', result);

    return NextResponse.json({
      success: true,
      message: 'RSVP berhasil dikirim',
      data: result
    });

  } catch (error) {
    console.error('💥 API error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Terjadi kesalahan server',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const couple = searchParams.get('couple');
    const limit = parseInt(searchParams.get('limit') || '50');

    if (!couple) {
      return NextResponse.json(
        { success: false, error: 'Parameter couple diperlukan' },
        { status: 400 }
      );
    }

    const supabase = createServerClient();
    const { data, error } = await supabase
      .from('rsvps')
      .select('*')
      .eq('couple_slug', couple)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('❌ Database error:', error);
      return NextResponse.json(
        { success: false, error: 'Gagal mengambil data' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: data || []
    });

  } catch (error) {
    console.error('💥 API error:', error);
    return NextResponse.json(
      { success: false, error: 'Terjadi kesalahan server' },
      { status: 500 }
    );
  }
}