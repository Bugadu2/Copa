import { CapacitorSQLite, SQLiteDBConnection } from "@capacitor-community/sqlite";

const dbName = 'appdatabase';
let db: SQLiteDBConnection

export async function initDatabase() {
    try {
        db = await CapacitorSQLite.createConnection({ database: dbName });
        await db.open();
        await db.execute
        (`CREATE TABLE IF NOT EXISTS contatos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            telefone TEXT
        )`);

        await db.execute(`CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            login TEXT NOT NULL UNIQUE,
            senha TEXT NOT NULL
        )`);

        console.log('Database initialized successfully');
    } 
    catch (error) {
      console.error('Error initializing database:', error);
      }
}

export async function addContato(id: number, name: string, email: string, telefone: string) {
    const query = `INSERT INTO contatos (id, name, email, telefone) VALUES (?, ?, ?, ?)`;
    await db.run({ statement: query, values: [id, name, email, telefone] });
}

export async function listContatos() {
    const result = await db.query({ statement: `SELECT * FROM contatos` });
    return result.values || [];
}

export async function deleteContatoById(id: number) {
    const query = `DELETE FROM contatos WHERE id = ?`;
   return await db.run({ statement: query, values: [id] });
}

export async function updateContato(id: number, name: string, email: string, telefone: string) {
    const query = `UPDATE contatos SET name = ?, email = ?, telefone = ? WHERE id = ?`;
    await db.run({ statement: query, values: [name, email, telefone, id] });
}

export async function findContatoById(id: number) {
    const query = `SELECT * FROM contatos WHERE id = ?`;
    const result = await db.query({ statement: query, values: [id] });
    return result.values?.[0] || null;
}

export async function addUsuario(nome: string, login: string, senha: string) {
    const query = `INSERT INTO usuarios (nome, login, senha) VALUES (?, ?, ?)`;
    return await db.run({ statement: query, values: [nome, login, senha] });
}

export async function realizarLogin(login: string, senha: string) {
    const query = `SELECT id, nome, login FROM usuarios WHERE login = ? AND senha = ?`;
    const result = await db.query({ statement: query, values: [login, senha] });
    return result.values?.[0] || null;
}

export async function updateUsuario(id: number, nome: string, login: string, senha: string) {
    const query = `UPDATE usuarios SET nome = ?, login = ?, senha = ? WHERE id = ?`;
    return await db.run({ statement: query, values: [nome, login, senha, id] });
}

export async function listUsuarios() {
    const result = await db.query({ statement: `SELECT id, nome, login FROM usuarios` });
    return result.values || [];
}

export async function findUsuarioById(id: number) {
    const query = `SELECT id, nome, login FROM usuarios WHERE id = ?`;
    const result = await db.query({ statement: query, values: [id] });
    return result.values?.[0] || null;
}