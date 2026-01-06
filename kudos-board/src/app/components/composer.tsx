// app/components/composer.tsx
'use client';

import { createKudo } from '@/app/actions';
import { useRef } from 'react';

export default function Composer() {
  const formRef = useRef<HTMLFormElement>(null);

  async function handleSubmit(formData: FormData) {
    await createKudo(formData);
    formRef.current?.reset();
  }

  return (
    <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
      <form ref={formRef} action={handleSubmit} className="flex flex-col gap-3">
        <label htmlFor="message" className="sr-only">Message</label>
        <textarea
          name="message"
          id="message"
          rows={2}
          placeholder="Type a nice message..."
          className="w-full p-3 rounded-lg border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none"
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
          >
            Post Kudo
          </button>
        </div>
      </form>
    </div>
  );
}