import assert from 'node:assert/strict';
import test from 'node:test';
import { validateEnquiryInput } from '../src/lib/enquiry-validation.ts';

test('normalizes an Indian callback request and allows an omitted email', () => {
  const result = validateEnquiryInput({
    name: ' Uma Mahesh ',
    phone: '98765 43210',
    email: '',
  });

  assert.equal(result.data?.name, 'Uma Mahesh');
  assert.equal(result.data?.phone, '+919876543210');
  assert.equal(result.data?.email, null);
});

test('accepts a valid international phone number', () => {
  const result = validateEnquiryInput({
    name: 'Alex Buyer',
    phone: '+1 415 555 2671',
    email: 'ALEX@example.com',
  });

  assert.equal(result.data?.phone, '+14155552671');
  assert.equal(result.data?.email, 'alex@example.com');
});

test('rejects invalid phone numbers, emails, and unexpected properties', () => {
  assert.ok(validateEnquiryInput({
    name: 'Buyer',
    phone: '12345',
    email: 'not-an-email',
  }).errors?.phone);

  assert.ok(validateEnquiryInput({
    name: 'Buyer',
    phone: '+919876543210',
    email: 'not-an-email',
  }).errors?.email);

  assert.ok(validateEnquiryInput({
    name: 'Buyer',
    phone: '+919876543210',
    message: 'Unexpected public data',
  }).errors?.name);
});
