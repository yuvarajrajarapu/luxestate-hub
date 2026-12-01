import { useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, PhoneCall } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { validateEnquiryInput } from '@/lib/enquiry-validation';

type EnquiryFields = {
  name: string;
  phone: string;
  email: string;
};

const emptyFields: EnquiryFields = { name: '', phone: '', email: '' };

interface CustomerEnquirySectionProps {
  compact?: boolean;
}

function createIdempotencyKey(): string {
  if (!globalThis.crypto?.randomUUID) {
    throw new Error('This browser cannot securely submit the enquiry. Please update your browser.');
  }
  return globalThis.crypto.randomUUID();
}

const CustomerEnquirySection = ({ compact = false }: CustomerEnquirySectionProps) => {
  const [fields, setFields] = useState(emptyFields);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const idempotencyRef = useRef<{ fingerprint: string; key: string } | null>(null);

  const updateField = (field: keyof EnquiryFields, value: string) => {
    setFields((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      const next = { ...current };
      delete next[field];
      return next;
    });
    setSubmitError('');
    setSubmitted(false);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const validation = validateEnquiryInput(fields);
    if (!validation.data) {
      setFieldErrors(validation.errors || {});
      return;
    }

    const fingerprint = JSON.stringify(validation.data);
    try {
      if (idempotencyRef.current?.fingerprint !== fingerprint) {
        idempotencyRef.current = { fingerprint, key: createIdempotencyKey() };
      }

      setSubmitting(true);
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyRef.current.key,
        },
        body: JSON.stringify(fields),
      });
      const result = await response.json() as {
        error?: string;
        fields?: Record<string, string>;
      };

      if (!response.ok) {
        if (result.fields) setFieldErrors(result.fields);
        setSubmitError(result.error || 'We could not submit your request. Please try again.');
        return;
      }

      setFields(emptyFields);
      setFieldErrors({});
      setSubmitted(true);
      idempotencyRef.current = null;
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'We could not submit your request. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className={`${compact ? 'py-8 md:py-10' : 'py-14 md:py-18'} bg-slate-50`}
      aria-labelledby="callback-enquiry-heading"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto grid max-w-5xl gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-10">
          <div className="flex flex-col justify-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <PhoneCall className="h-6 w-6" />
            </div>
            <h2 id="callback-enquiry-heading" className="text-2xl font-semibold text-slate-900 md:text-3xl">
              Request a Callback
            </h2>
            <p className="mt-3 text-slate-600">
              Tell us how to reach you and our property team will get in touch.
            </p>
            <p className="mt-5 text-sm text-slate-500">
              Your contact details are used only to respond to this enquiry.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-2">
              <Label htmlFor="enquiry-name">Name</Label>
              <Input
                id="enquiry-name"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={fields.name}
                disabled={submitting}
                onChange={(event) => updateField('name', event.target.value)}
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'enquiry-name-error' : undefined}
                required
              />
              {fieldErrors.name && <p id="enquiry-name-error" className="text-sm text-red-600" role="alert">{fieldErrors.name}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="enquiry-phone">Phone number</Label>
              <Input
                id="enquiry-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                maxLength={30}
                value={fields.phone}
                disabled={submitting}
                onChange={(event) => updateField('phone', event.target.value)}
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={fieldErrors.phone ? 'enquiry-phone-error' : 'enquiry-phone-hint'}
                required
              />
              <p id="enquiry-phone-hint" className="text-xs text-slate-500">
                Include your country code if you are outside India.
              </p>
              {fieldErrors.phone && <p id="enquiry-phone-error" className="text-sm text-red-600" role="alert">{fieldErrors.phone}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="enquiry-email">Email <span className="font-normal text-slate-500">(optional)</span></Label>
              <Input
                id="enquiry-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={254}
                value={fields.email}
                disabled={submitting}
                onChange={(event) => updateField('email', event.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'enquiry-email-error' : undefined}
              />
              {fieldErrors.email && <p id="enquiry-email-error" className="text-sm text-red-600" role="alert">{fieldErrors.email}</p>}
            </div>

            {submitError && <p className="text-sm text-red-600" role="alert">{submitError}</p>}
            {submitted && (
              <p className="flex items-center gap-2 text-sm text-green-700" role="status">
                <CheckCircle2 className="h-4 w-4" />
                Thanks. Your callback request has been received.
              </p>
            )}

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {submitting ? 'Sending request…' : 'Request a callback'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CustomerEnquirySection;
