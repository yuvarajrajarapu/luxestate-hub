import { parsePhoneNumberFromString } from 'libphonenumber-js';

export interface EnquiryInput {
  name: string;
  phone: string;
  email: string | null;
}

export interface EnquiryValidation {
  data?: EnquiryInput;
  errors?: Partial<Record<'name' | 'phone' | 'email', string>>;
}

export function validateEnquiryInput(value: unknown): EnquiryValidation {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return { errors: { name: 'Enter your name.', phone: 'Enter a valid phone number.' } };
  }

  const input = value as Record<string, unknown>;
  const allowedFields = new Set(['name', 'phone', 'email']);
  if (Object.keys(input).some((key) => !allowedFields.has(key))) {
    return { errors: { name: 'The enquiry could not be submitted.' } };
  }

  const name = typeof input.name === 'string' ? input.name.trim() : '';
  const phoneText = typeof input.phone === 'string' ? input.phone.trim() : '';
  const emailText = typeof input.email === 'string' ? input.email.trim() : '';
  const errors: EnquiryValidation['errors'] = {};

  if (name.length < 2 || name.length > 80 || /[\u0000-\u001f\u007f]/.test(name)) {
    errors.name = 'Enter a name between 2 and 80 characters.';
  }

  const phoneNumber = phoneText
    ? parsePhoneNumberFromString(phoneText, 'IN')
    : undefined;
  if (!phoneNumber?.isValid()) {
    errors.phone = 'Enter a valid phone number, including its country code if outside India.';
  }

  if (
    emailText.length > 254 ||
    (emailText.length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailText))
  ) {
    errors.email = 'Enter a valid email address or leave it blank.';
  }

  if (Object.keys(errors).length > 0 || !phoneNumber) {
    return { errors };
  }

  return {
    data: {
      name,
      phone: phoneNumber.number,
      email: emailText ? emailText.toLowerCase() : null,
    },
  };
}
