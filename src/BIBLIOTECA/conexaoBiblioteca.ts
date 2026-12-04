import Database from "better-sqlite3";
const banco = new
Database("biblioteca.db")
banco.exec(`
    CREATE TABLE IF NOT EXISTS LIVROS (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    autor TEXT NOT NULL,
    ano_publicacao INTEGER NOT NULL,
    quantidade INTEGER NOR NULL);`);

export default banco;