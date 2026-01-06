// app/components/kudo-card.tsx
import { removeKudo } from '@/app/actions';

export default function KudoCard({ id, message, author }: { id: string, message: string, author: string }) {
  return (
    <div className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 flex justify-between items-start group hover:border-indigo-200 transition-colors">
      <div>
        <p className="text-lg text-slate-800 mb-2">{message}</p>
        <p className="text-sm text-slate-400 font-medium">- {author}</p>
      </div>
      
      <form action={removeKudo}>
        <input type="hidden" name="id" value={id} />
        <button 
          type="submit"
          className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          aria-label="Delete Kudo"
        >
          ✕
        </button>
      </form>
    </div>
  );
}