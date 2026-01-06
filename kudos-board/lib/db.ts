// lib/db.ts
 
// Global variable to persist data across hot reloads in development
const globalForDb = global as unknown as { kudos: Kudo[] };
 
export type Kudo = {
  id: string;
  message: string;
  author: string;
  createdAt: string;
};
 
// Initial Seed Data
const initialKudos: Kudo[] = [
  { id: '1', message: 'Great job on the presentation!', author: 'Alice', createdAt: new Date().toISOString() },
  { id: '2', message: 'Thanks for debugging that CSS issue.', author: 'Bob', createdAt: new Date().toISOString() },
];
 
const db = globalForDb.kudos || initialKudos;
if (process.env.NODE_ENV !== 'production') globalForDb.kudos = db;
 
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
 
export const getKudos = async (): Promise<Kudo[]> => {
  await delay(500); // Simulate network latency
  return [...db].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};
 
export const addKudo = async (message: string, author: string = 'Anonymous') => {
  await delay(800); // Simulate write latency
  const newKudo = {
    id: Math.random().toString(36).substring(7),
    message,
    author,
    createdAt: new Date().toISOString(),
  };
  db.push(newKudo);
  return newKudo;
};
 
export const deleteKudo = async (id: string) => {
  await delay(500);
  const index = db.findIndex((k) => k.id === id);
  if (index > -1) {
    db.splice(index, 1);
  }
};