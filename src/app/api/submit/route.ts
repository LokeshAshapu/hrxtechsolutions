import { NextRequest, NextResponse } from 'next/server';
import { ensurePortalSubmissionsTable, getPool } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Honeypot anti-spam check
    const website = formData.get('website');
    if (website && String(website).trim() !== '') {
      return NextResponse.json({
        status: 'success',
        message: 'Spam detected, but returning success.',
      });
    }

    const role = formData.get('Role') ? String(formData.get('Role')) : null;
    const submissionType = role ? 'internship' : 'contact';
    const name = String(formData.get('Name') || formData.get('name') || '').trim();
    const email = String(formData.get('Email') || formData.get('email') || '').trim();
    const phone = formData.get('phone') ? String(formData.get('phone')).trim() : null;
    const subject = formData.get('subject') ? String(formData.get('subject')).trim() : null;
    const message = String(formData.get('Message') || formData.get('message') || '').trim();
    const resumeFile = formData.get('Resume');
    const resumeFilename =
      resumeFile instanceof File && resumeFile.size > 0 ? resumeFile.name : null;

    if (!name || !email || !message) {
      return NextResponse.json(
        { status: 'error', message: 'Name, email, and message are required.' },
        { status: 400 }
      );
    }

    await ensurePortalSubmissionsTable();
    const pool = getPool();
    await pool.query(
      `INSERT INTO portal_submissions
        (submission_type, name, email, phone, subject, role, resume_filename, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [submissionType, name, email, phone, subject, role, resumeFilename, message]
    );

    return NextResponse.json({
      status: 'success',
      message: 'Application submitted successfully!',
    });
  } catch (error) {
    console.error('[HRX PostgreSQL Submission Error]', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Server error: Failed to save submission to PostgreSQL. Please try again.',
      },
      { status: 500 }
    );
  }
}
