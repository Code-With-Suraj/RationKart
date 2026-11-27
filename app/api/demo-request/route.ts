import { NextRequest, NextResponse } from 'next/server';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { buildEnquiryWhatsAppMessage, buildWhatsAppUrl } from '@/lib/contact';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

interface SavedEnquiry {
  referenceId: string;
  savedAt: string;
  fullName: string;
  companyName: string;
  phone: string;
  workEmail: string;
  businessType: string;
  locationCount: string;
  managementNeed: string;
}

async function persistEnquiry(record: SavedEnquiry): Promise<void> {
  const dataDir = path.join(process.cwd(), 'data');
  const filePath = path.join(dataDir, 'enquiries.json');

  await mkdir(dataDir, { recursive: true });

  let existing: SavedEnquiry[] = [];
  try {
    const raw = await readFile(filePath, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      existing = parsed;
    }
  } catch {
    existing = [];
  }

  existing.unshift(record);
  await writeFile(filePath, JSON.stringify(existing.slice(0, 1000), null, 2), 'utf-8');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const fullName = String(body.fullName ?? '').trim();
    const companyName = String(body.companyName ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const workEmail = String(body.workEmail ?? '').trim();
    const businessType = String(body.businessType ?? '').trim();
    const locationCount = String(body.locationCount ?? '').trim();
    const managementNeed = String(body.managementNeed ?? '').trim();

    const errors: Record<string, string> = {};

    if (fullName.length < 2 || fullName.length > 120) {
      errors.fullName = 'Please enter your full name.';
    }
    if (companyName.length < 2 || companyName.length > 140) {
      errors.companyName = 'Please enter your company name.';
    }
    if (!PHONE_REGEX.test(phone)) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!EMAIL_REGEX.test(workEmail)) {
      errors.workEmail = 'Please enter a valid work email address.';
    }
    if (!businessType) {
      errors.businessType = 'Please select your business type.';
    }
    if (!locationCount) {
      errors.locationCount = 'Please select the number of locations.';
    }
    if (managementNeed.length < 5 || managementNeed.length > 1000) {
      errors.managementNeed = 'Please share a brief note on what you want to manage.';
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { ok: false, message: 'Please review the highlighted fields.', errors },
        { status: 400 }
      );
    }

    const referenceId = `RK-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const savedAt = new Date().toISOString();

    const record: SavedEnquiry = {
      referenceId,
      savedAt,
      fullName,
      companyName,
      phone,
      workEmail,
      businessType,
      locationCount,
      managementNeed,
    };

    try {
      await persistEnquiry(record);
    } catch {
      // Continue returning WhatsApp URL cleanly even on read-only serverless file systems
    }

    const whatsappMessage = buildEnquiryWhatsAppMessage(record, referenceId);
    const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        savedAt,
        whatsappUrl,
        whatsappMessage,
        message: 'Your enquiry has been saved and is ready to send on WhatsApp.',
        summary: {
          fullName,
          companyName,
          businessType,
          locationCount,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: 'Unable to process your request right now. Please try again.' },
      { status: 400 }
    );
  }
}
