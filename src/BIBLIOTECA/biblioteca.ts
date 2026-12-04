export class Livro {
   private _titulo: string;
   private _autor: string;
   private _ano_publicacao: number;
   private _quantidade: number;

    constructor(titulo: string, autor: string, ano_publicacao: number, quantidade: number){
        this._titulo = titulo
        this._autor = autor
        this._ano_publicacao = ano_publicacao
        this._quantidade = quantidade
    }
        // Getters
    get titulo(): string {
        return this._titulo;
    }

    get autor(): string {
        return this._autor;
    }

    get ano_publicacao(): number {
        return this._ano_publicacao;
    }

    get quantidade(): number {
        return this._quantidade;
    }

    // Setters
    set titulo(novoTitulo: string) {
        if (novoTitulo.trim() === "") {
            throw new Error("O título não pode ficar vazio!");
        }
        this._titulo = novoTitulo;
    }

    set autor(novoAutor: string) {
        if (novoAutor.trim() === "") {
            throw new Error("O autor não pode ficar vazio!");
        }
        this._autor = novoAutor;
    }

    set ano_publicacao(novoAno: number) {
        if (!Number.isInteger(novoAno) || novoAno <= 0) {
            throw new Error("O ano deve ser positivo!");
        }
        this._ano_publicacao = novoAno;
    }

    set quantidade(novaQuantidade: number) {
        if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
            throw new Error("A quantidade não pode ser negativa!");
        }
        this._quantidade = novaQuantidade;
    }

}
