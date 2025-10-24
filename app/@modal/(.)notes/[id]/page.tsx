import Modal from '@/components/Modal/Modal';
import { fetchNoteById } from '@/lib/api';

type Props = {
  params: { id: string };
};

export default async function NotePreview({ params }: Props) {
  const { id } = params;          // без await
  const note = await fetchNoteById(id);

  return (
    <Modal>
      <h2>{note.title}</h2>
      <p>{note.content}</p>
    </Modal>
  );
}
