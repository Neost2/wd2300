// app/page.tsx
import { getKudos } from '../../lib/db';
import Composer from './components/composer';
import KudoCard from './components/kudo-card';

export default async function Home() {
  // Replace dummyKudos with real data
  const kudos = await getKudos();
  
  return (
    <section className="flex flex-col gap-6">
      <Composer />
 
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-slate-700">Recent Kudos</h2>
        
        {kudos.map((kudo) => (
          <KudoCard 
            key={kudo.id} 
            id={kudo.id} 
            message={kudo.message} 
            author={kudo.author} 
          />
        ))}
        
        {kudos.length === 0 && (
          <div className="p-4 bg-gray-50 text-gray-600 rounded text-center">
            No kudos yet. Be the first to post one!
          </div>
        )}
      </div>
    </section>
  );
}