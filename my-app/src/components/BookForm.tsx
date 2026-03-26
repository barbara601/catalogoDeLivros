import { useState } from 'react';
import type { Livro } from '../tipos/Livro';
import './BookForm.css';

type Props = {
  aoAdicionar: (livro: Omit<Livro, "_id">) => void;
};

const BookForm = ({ aoAdicionar }: Props) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<"Lido" | "Não lido">("Não lido");

  const adicionar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) return;

    aoAdicionar({ title, author, status });

    setTitle('');
    setAuthor('');
    setStatus("Não lido");
  };

  return (
    <form onSubmit={adicionar}>

      <input
        type="text"
        placeholder="Título do livro"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Autor do livro"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={status}
        onChange={(e) =>
          setStatus(e.target.value as "Lido" | "Não lido")
        }
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>

      <button type="submit">Adicionar</button>
    </form>
  );
};

export default BookForm;