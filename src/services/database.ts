import { CapacitorSQLite, SQLiteConnection ,SQLiteDBConnection } from '@capacitor-community/sqlite';
 
const dbName = 'appdata'
let db: SQLiteDBConnection | null = null
let initialized = false
const sqliteConnection = new SQLiteConnection(CapacitorSQLite);
 
async function ensureDatabase() {
    if (initialized && db){
        return
    }
    if (!db){
        db = await sqliteConnection.createConnection(dbName, false, 'no-encypytion', 1, false)
    }
 
     await db.open()
     await db.execute(
         `CREATE TABLE IF NOT EXISTS contatos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL,
            telefone TEXT
        );`,
     )
     await db.execute(
         `CREATE TABLE IF NOT EXISTS usuario (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            login TEXT NOT NULL UNIQUE,
            senha TEXT
        );`,
  )
 
   initialized = true
}
 
function getDb() {
    if (!db) {
        throw new Error('Database ainda não inicializado')
    }
    return db
}
 
export async function initDatabase() {
    try {
        await ensureDatabase()
    } catch (error) {
        console.error('Erro ao inicializar o Db:', error)
        throw error
    }
}
 
export async function addContato(nome: string, email: string, telefone?: string) {
    await ensureDatabase()
    const query = 'INSERT INTO contatos (nome, email, telefone) VALUES (?, ?, ?);'
    await getDb().run(query, [nome, email, telefone])
}
export async function listarContatos() {
    await ensureDatabase()
    const result = await getDb().query('SELECT * FROM contatos;')
    return result.values || []
}
 
export async function deletarContatoById(id: number){
    const query = 'DELETE FROM contatos WHERE id = ?';
    await ensureDatabase()
    return await getDb().run(query, [id])
}
export async function updateContato(id: number, nome: string, email: string, telefone: string) {
    const query = 'UPDATE contatos SET nome = ?, email = ?, telefone = ? WHERE id = ?';
    await ensureDatabase()
    await getDb().run(query, [nome, email, telefone, id])
}
export async function findContatoById(id: number) {
    const query = 'SELECT * FROM contatos WHERE id = ?';
    await ensureDatabase()
    const result = await getDb().query(query, [id])
    return result.values || [];
}
export async function addUsuario(nome: string, login: string, senha: string) {
    const query = 'INSERT INTO usuario (nome, login, senha) VALUES (?, ?, ?);'
    await ensureDatabase()
    await getDb().run(query, [nome, login, senha])
}
 
export async function updateUsuario(id: number, nome: string, login: string, senha: string) {
    const query = 'UPDATE usuario SET nome = ?, login = ?, senha = ? WHERE id = ?;'
    await ensureDatabase()
    await getDb().run(query, [nome, login, senha, id])
}
 
export async function realizarLogin(login: string, senha: string) {
    const query = 'SELECT * FROM usuario WHERE login = ? AND senha = ?';
    await ensureDatabase()
    const result = await getDb().query(query, [login, senha]);
    return result.values || [];
}