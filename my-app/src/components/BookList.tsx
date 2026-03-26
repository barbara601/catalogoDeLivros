import type { Livro } from '../tipos/Livro';
import BookItem from './BookItem';
import './BookList.css';

type Props = {
  livros: Livro[];
  aoRemover: (id: string) => void;
  aoAtualizar: (livro: Livro) => void;
};

const BookList = ({ livros, aoRemover, aoAtualizar }: Props) => {
  return (
    <div className="book-list">
      {livros.map((livro) => (
        <BookItem
          key={livro._id}
          livro={livro}
          aoRemover={aoRemover}
          aoAtualizar={aoAtualizar}
        />
      ))}
    </div>
  );
};

export default BookList;