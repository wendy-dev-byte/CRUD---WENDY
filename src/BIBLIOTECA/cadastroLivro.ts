import { Livro } from "./biblioteca";
import banco from "./conexaoBiblioteca";

const inserirLivro = banco.prepare(`
    INSERT INTO livros (
        titulo, autor, ano_publicacao, quantidade
    )
    VALUES (?, ?, ?, ?)
`);

const verificarLivro = banco.prepare(`
    SELECT * FROM livros
    WHERE titulo = ? AND autor = ?
`);

export function cadastrarLivro(livro: Livro) {
    const existente = verificarLivro.get(
        livro.titulo,
        livro.autor
    );

    if (existente) {
        throw new Error("Esse livro já está cadastrado!");
    }

    inserirLivro.run(
        livro.titulo,
        livro.autor,
        livro.ano_publicacao,
        livro.quantidade
    );
}