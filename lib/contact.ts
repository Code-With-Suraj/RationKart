export const CONTACT_PHONE_RAW = '9355337839';
export const CONTACT_PHONE_E164 = '+919355337839';
export const CONTACT_PHONE_DISPLAY = '+91 93553 37839';
export const CONTACT_PHONE_HREF = `tel:${CONTACT_PHONE_E164}`;
export const WHATSAPP_NUMBER = '919355337839';

export const DEVELOPER_PROFILE = {
  name: 'Suraj Singh',
  role: 'Google Apps Script Developer & Data Analyst',
  brand: 'Suraj Automation',
  copyright: '© 2025 Suraj Automation',
  email: 'suraj.gasdeveloper@gmail.com',
  emailHref: 'mailto:suraj.gasdeveloper@gmail.com',
  phoneDisplay: '+91 88516 66208',
  phoneHref: 'tel:+918851666208',
  websiteDisplay: 'surajdx.com',
  websiteHref: 'https://surajdx.com',
} as const;

export interface EnquiryFormFields {
  fullName: string;
  companyName: string;
  phone: string;
  workEmail: string;
  businessType: string;
  locationCount: string;
  managementNeed: string;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildQuickWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hello RationKart Team, I would like to book a demo and learn more about RationKart Store & Inventory Management Software.'
  );
}

export function buildEnquiryWhatsAppMessage(
  fields: Partial<EnquiryFormFields>,
  referenceId?: string
): string {
  const lines: string[] = [
    referenceId
      ? `*New RationKart Demo Enquiry (${referenceId})*`
      : '*New RationKart Demo Enquiry*',
    '',
  ];

  if (fields.fullName?.trim()) lines.push(`*Name:* ${fields.fullName.trim()}`);
  if (fields.companyName?.trim()) lines.push(`*Company:* ${fields.companyName.trim()}`);
  if (fields.phone?.trim()) lines.push(`*Phone:* ${fields.phone.trim()}`);
  if (fields.workEmail?.trim()) lines.push(`*Work Email:* ${fields.workEmail.trim()}`);
  if (fields.businessType?.trim()) lines.push(`*Business Type:* ${fields.businessType.trim()}`);
  if (fields.locationCount?.trim()) lines.push(`*Locations:* ${fields.locationCount.trim()}`);
  if (fields.managementNeed?.trim()) {
    lines.push(`*Looking to Manage:* ${fields.managementNeed.trim()}`);
  }

  if (lines.length === 2) {
    return 'Hello RationKart Team, I would like to book a free demo of RationKart Store & Inventory Management Software.';
  }

  lines.push('', 'Sent via RationKart Website Enquiry Form');
  return lines.join('\n');
}
