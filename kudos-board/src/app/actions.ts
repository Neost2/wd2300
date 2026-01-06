// app/actions.ts
'use server';

import { revalidatePath } from 'next/cache';
import { addKudo as dbAddKudo, deleteKudo as dbDeleteKudo } from '../../lib/db';

export async function createKudo(formData: FormData) {
  const message = formData.get('message') as string;
  
  if (!message || message.trim().length === 0) {
    return { error: 'Message cannot be empty' };
  }
  
  await dbAddKudo(message, 'Anonymous');
  revalidatePath('/');
}

export async function removeKudo(formData: FormData) {
  const id = formData.get('id') as string;
  
  if (!id) {
    return { error: 'Invalid kudo ID' };
  }
  
  await dbDeleteKudo(id);
  revalidatePath('/');
}