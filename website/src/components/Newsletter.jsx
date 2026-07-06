import { useState } from 'react';
import { submitForm } from '../utils/submitForm';

export default function Newsletter() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
      await submitForm(data, { subject: 'Newsletter Signup' });
      setStatus('success');
      e.target.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="bg-navy-900 py-16">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <h2 className="font-serif text-3xl text-white">Sign Up for Our Newsletter</h2>
        <p className="mt-3 text-white/60">
          Receive market updates and information on Avid&apos;s latest investment opportunities.
        </p>
        <form className="mt-8 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit}>
          <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />
          <input
            type="email"
            name="email"
            placeholder="Your email address"
            required
            disabled={status === 'submitting'}
            className="flex-1 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm text-white placeholder:text-white/40 focus:border-gold-400 focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={status === 'submitting'}
            className="rounded-full bg-gold-400 px-8 py-3 text-sm font-semibold text-navy-950 hover:bg-gold-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'submitting' ? 'Sending…' : status === 'success' ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
        {status === 'error' && (
          <p className="mt-3 text-sm text-red-300">
            Something went wrong. Please try again later.
          </p>
        )}
      </div>
    </section>
  );
}
