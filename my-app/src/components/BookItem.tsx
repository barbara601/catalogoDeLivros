import type { Livro } from '../tipos/Livro';
import './BookItem.css';

type Props = {
  livro: Livro;
  aoRemover: (id: string) => void;
  aoAtualizar: (livro: Livro) => void;
};

const BookItem = ({ livro, aoRemover, aoAtualizar }: Props) => {
  return (
    <div className="book-item">
      <strong>{livro.title}</strong>
      <p>{livro.author}</p>
      <p>Status: {livro.status}</p>

      <div className="actions">
        <button onClick={() => livro._id && aoRemover(livro._id)}>
          Remover
        </button>

        <button onClick={() => aoAtualizar(livro)}>
          Status
        </button>
      </div>
    </div>
  );
};

export default BookItem;