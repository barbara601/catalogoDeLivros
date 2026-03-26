import {useEffect, useState} from 'react'
import './App.css'
import BookForm from './components/BookForm'
import type {Livro} from './tipos/Livro'
import BookList from './components/BookList'
import axios from 'axios'

const API_URL = "https://crudcrud.com/api/32e4384107d9496aba556faf59829104/livros"

type NovoLivro = Omit<Livro, "_id">;

function App() {

  const [livros, setLivros] = useState<Livro[]>([])

  //adicionar
  const adicionarLivro = (dados: NovoLivro) => {

  axios
    .post<Livro>(API_URL, dados)
    .then((resposta) => {
      setLivros(prev => [...prev, resposta.data]);
    })

    .catch((erro) => {
      console.error(erro);
    });
};

  //remover
  const removerLivro = (id: string) => {
    
    axios
    .delete(`${API_URL}/${id}`)
    .then(() => {
      setLivros(prev => prev.filter(livro => livro._id !== id));
    })

    .catch((erro) => {
      console.error(erro);
    });
}

  //buscar
  useEffect(() => {

  axios
    .get<Livro[]>(API_URL)
    .then((resposta) => {
      setLivros(resposta.data);
    })

    .catch((erro) => {
      console.error(erro);
    });

}, []);

  //atualizar status
  const atualizarStatus = (livro: Livro) => {
  if (!livro._id) return;

  const atualizado: Livro = {
    ...livro,
    status: livro.status === "Lido" ? "Não lido" : "Lido"
  };

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {_id, ...semId } = atualizado;

  axios
    .put(`${API_URL}/${livro._id}`, semId)
    .then(() => {
      setLivros(prev =>
        prev.map(l => (l._id === livro._id ? atualizado : l))
      );
    })

    .catch((erro) => {
      console.error(erro);
    });
};

  return (
  <div className="app-container">
    <h1>Catálogo de Livros</h1>

    <div className="section">
      <BookForm aoAdicionar={adicionarLivro} />
    </div>

    <BookList 
      livros={livros} 
      aoRemover={removerLivro} 
      aoAtualizar={atualizarStatus}
    />
  </div>
);
}

export default App;