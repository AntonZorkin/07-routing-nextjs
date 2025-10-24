// import Modal from '@/components/Modal/Modal';
import { fetchNoteById } from '@/lib/api';
import NotePreviewClient from './NotePreview.client';

export default async function NotePreview({
  params,
}: {
  params: { id: string };
}) {
  const note = await fetchNoteById(params.id);

  return <NotePreviewClient title={note.title} content={note.content} />;
}
