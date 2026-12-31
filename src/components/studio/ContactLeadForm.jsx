import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { MessageCircle, CheckCircle2, Loader2, Tag } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { submitLead } from '../../lib/dataService';
import { buildWhatsAppUrl, CONTACT_PLAN_OPTIONS } from '../../config/siteConfig';
import { SplitPillButton } from './SplitPillButton';

const BUDGET_OPTIONS = [
  'Under ₹10,000',
  '₹10,000 – ₹20,000',
  '₹20,000 – ₹35,000',
  '₹35,000 – ₹50,000',
  '₹50,000+',
];

export function ContactLeadForm({
  initialService = '',
  initialEstimate = '',
  showCoupon = true,
  cardClassName = '',
}) {
  const { settings } = useSiteData();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    business_type: '',
    service_interest: initialService,
    budget: '',
    coupon: '',
    message: initialEstimate,
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      service_interest: initialService || prev.service_interest,
      message: initialEstimate || prev.message,
    }));
  }, [initialService, initialEstimate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.message.trim()
    ) {
      toast.error('Please fill in your name, email, phone, and project details.');
      return;
    }

    setSubmitting(true);
    try {
      const messageWithCoupon = form.coupon.trim()
        ? `${form.message.trim()}\n\n[Offer / Coupon Code: ${form.coupon.trim().toUpperCase()}]`
        : form.message.trim();

      const result = await submitLead({
        name: form.name,
        email: form.email,
        phone: form.phone,
        business_type: form.business_type,
        service_interest: form.service_interest,
        budget: form.budget,
        message: messageWithCoupon,
      });

      const waMessage = [
        `Hi ${settings.agency_name}! I just submitted an inquiry:`,
        `• Name: ${form.name}`,
        `• Business: ${form.business_type || 'Not specified'}`,
        `• Plan / Service: ${form.service_interest || 'General Inquiry'}`,
        `• Budget: ${form.budget || 'Flexible'}`,
        form.coupon.trim() ? `• Offer Code: ${form.coupon.trim().toUpperCase()}` : null,
        `• Phone: ${form.phone}`,
        `• Details: ${form.message}`,
      ]
        .filter(Boolean)
        .join('\n');

      setSubmittedData({
        savedToDatabase: result.savedToDatabase,
        waUrl: buildWhatsAppUrl(settings.whatsapp_number, waMessage),
        name: form.name,
      });

      toast.success(
        result.savedToDatabase
          ? 'Inquiry saved! Continue directly on WhatsApp below.'
          : 'Inquiry prepared (connect Supabase in .env to persist leads).'
      );
    } catch (err) {
      console.error(err);
      toast.error(err.message || 'Could not save inquiry right now. Please WhatsApp us directly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    return (
      <div className={`rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-8 md:p-10 ${cardClassName}`}>
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2A4B33] text-[#F5A623]">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-heading text-3xl font-extrabold text-[#1A1A1A]">
          Thank you, {submittedData.name}!
        </h3>
        <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-[#646863]">
          {submittedData.savedToDatabase
            ? 'Your project brief is safely saved in our CRM. Open WhatsApp below to continue immediately with our team.'
            : 'Your brief is ready below. (Demo mode: connect Supabase in .env to save leads to your database.)'}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <SplitPillButton href={submittedData.waUrl} external variant="green">
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-[#F5A623]" />
              Continue on WhatsApp
            </span>
          </SplitPillButton>
          <button
            type="button"
            onClick={() => {
              setSubmittedData(null);
              setForm({
                name: '',
                email: '',
                phone: '',
                business_type: '',
                service_interest: '',
                budget: '',
                coupon: '',
                message: '',
              });
            }}
            className="cursor-pointer rounded-full border border-[#E6E6E1] bg-[#FFFFFF] px-5 py-3 text-[13px] font-semibold text-[#1A1A1A] hover:border-[#2A4B33]"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  // Ensure an incoming pre-filled plan option always shows inside the select list
  const options =
    form.service_interest && !CONTACT_PLAN_OPTIONS.includes(form.service_interest)
      ? [form.service_interest, ...CONTACT_PLAN_OPTIONS]
      : CONTACT_PLAN_OPTIONS;

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 rounded-[24px] border border-[#E6E6E1] bg-[#F5F5F2] p-6 md:p-8 ${cardClassName}`}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Your Name *
          </label>
          <input
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Aarav Sharma"
            className="studio-input"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Email Address *
          </label>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="studio-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Phone / WhatsApp *
          </label>
          <input
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91 98XXX XXXXX"
            className="studio-input"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Business Type
          </label>
          <input
            name="business_type"
            type="text"
            value={form.business_type}
            onChange={handleChange}
            placeholder="e.g. Clinic, D2C, Real Estate"
            className="studio-input"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Selected Plan / Service
          </label>
          <select
            name="service_interest"
            value={form.service_interest}
            onChange={handleChange}
            className="studio-input"
          >
            <option value="">Select plan or service</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
            Budget Range
          </label>
          <select
            name="budget"
            value={form.budget}
            onChange={handleChange}
            className="studio-input"
          >
            <option value="">Select estimated budget</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showCoupon && (
        <div>
          <label className="mb-1.5 flex items-center gap-1.5 text-[12px] font-semibold text-[#1A1A1A]">
            <Tag className="h-3.5 w-3.5 text-[#F5A623]" />
            Coupon / Offer Code (Optional)
          </label>
          <input
            name="coupon"
            type="text"
            value={form.coupon}
            onChange={handleChange}
            placeholder="e.g. LAUNCH10"
            className="studio-input font-mono text-[13px] uppercase"
          />
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-[12px] font-semibold text-[#1A1A1A]">
          Project Details *
        </label>
        <textarea
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Tell us about what you're building, target launch date, or reference links..."
          className="studio-input resize-y"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#2A4B33] px-7 py-4 text-[14px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#1F3826] disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-[#F5A623]" />
              Submitting Brief...
            </>
          ) : (
            <>
              Send Inquiry &amp; Get WhatsApp Link
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F5A623] text-[#1A1A1A]">
                →
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
