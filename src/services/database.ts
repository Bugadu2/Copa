import { CapacitorSQLite, SQLiteConnection, SQLiteDBConnection } from '@capacitor-community/sqlite'
import { stickers as defaultStickers, Sticker } from '@/data/stickers'

function normalizeOwner(owner: string) {
  if (!owner || typeof owner !== 'string') return ''
  return owner.trim().toLowerCase()
}

const dbName = 'appdata'
let db: SQLiteDBConnection | null = null
let initialized = false
const sqliteConnection = new SQLiteConnection(CapacitorSQLite)

async function ensureDatabase() {
  if (initialized && db) {
    return
  }

  if (!db) {
    db = await sqliteConnection.createConnection(dbName, false, 'no-encypytion', 1, false)
  }

  await db.open()

  await db.execute(
    `CREATE TABLE IF NOT EXISTS contatos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL,
      telefone TEXT
    );`
  )

  await db.execute(
    `CREATE TABLE IF NOT EXISTS usuario (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      login TEXT NOT NULL UNIQUE,
      senha TEXT
    );`
  )

  await db.execute(
    `CREATE TABLE IF NOT EXISTS stickers (
      id INTEGER NOT NULL,
      owner TEXT NOT NULL,
      nome TEXT NOT NULL,
      selecao TEXT NOT NULL,
      foto TEXT NOT NULL,
      raridade TEXT NOT NULL,
      coletada INTEGER NOT NULL DEFAULT 0,
      favorite INTEGER NOT NULL DEFAULT 0,
      collected_at TEXT,
      PRIMARY KEY (id, owner)
    );`
  )

  await db.execute(
    `CREATE TABLE IF NOT EXISTS achievements (
      id TEXT NOT NULL,
      owner TEXT NOT NULL,
      unlocked INTEGER NOT NULL DEFAULT 0,
      unlocked_at TEXT,
      PRIMARY KEY (id, owner)
    );`
  )

  initialized = true
}
 
function getDb() {
  if (!db) {
    throw new Error('Database ainda nÃ£o inicializado')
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

export async function seedUserStickers(owner: string) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return

  await ensureDatabase()
  const countResult = await getDb().query('SELECT COUNT(*) AS total FROM stickers WHERE owner = ?;', [normalizedOwner])
  const count = Number(countResult.values?.[0]?.total || 0)

  if (count > 0) {
    return
  }

  const queries = defaultStickers.map((sticker: Sticker) =>
    getDb().run(
      `INSERT INTO stickers (id, owner, nome, selecao, foto, raridade, coletada, favorite, collected_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      [
        sticker.id,
        normalizedOwner,
        sticker.nome,
        sticker.selecao,
        sticker.foto,
        sticker.raridade,
        sticker.coletada ? 1 : 0,
        sticker.favorite ? 1 : 0,
        sticker.coletada ? new Date().toISOString() : null
      ]
    )
  )

  await Promise.all(queries)
}

export async function getUserStickers(owner: string) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return []

  await ensureDatabase()
  await seedUserStickers(normalizedOwner)

  const result = await getDb().query('SELECT * FROM stickers WHERE owner = ? ORDER BY id;', [normalizedOwner])
  return (result.values || []).map((item) => ({
    ...item,
    coletada: item.coletada === 1,
    favorite: item.favorite === 1,
    collected_at: item.collected_at || null
  }))
}

export async function updateSticker(owner: string, sticker: any) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return

  await ensureDatabase()
  const query = `INSERT OR REPLACE INTO stickers (
      id, owner, nome, selecao, foto, raridade, coletada, favorite, collected_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`

  await getDb().run(query, [
    sticker.id,
    normalizedOwner,
    sticker.nome,
    sticker.selecao,
    sticker.foto,
    sticker.raridade,
    sticker.coletada ? 1 : 0,
    sticker.favorite ? 1 : 0,
    sticker.collected_at || null
  ])
}

export async function getUserAchievements(owner: string) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return []

  await ensureDatabase()
  const result = await getDb().query('SELECT * FROM achievements WHERE owner = ?;', [normalizedOwner])
  return (result.values || []).map((item) => ({
    ...item,
    unlocked: item.unlocked === 1,
    unlocked_at: item.unlocked_at || null
  }))
}

export async function saveAchievements(owner: string, achievements: any[]) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return

  await ensureDatabase()

  const queries = achievements.map((achievement) =>
    getDb().run(
      `INSERT OR REPLACE INTO achievements (id, owner, unlocked, unlocked_at)
        VALUES (?, ?, ?, ?);`,
      [
        achievement.id,
        normalizedOwner,
        achievement.desbloqueada ? 1 : 0,
        achievement.dataDesbloqueio || null
      ]
    )
  )

  await Promise.all(queries)
}

export async function getUserStickerCounts(owner: string) {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) {
    return {
      total: 0,
      collected: 0,
      raras: 0,
      brilhantes: 0,
      favorites: 0
    }
  }

  await ensureDatabase()
  const result = await getDb().query(
    `SELECT
      COUNT(*) AS total,
      SUM(coletada) AS collected,
      SUM(CASE WHEN coletada = 1 AND raridade = 'rara' THEN 1 ELSE 0 END) AS raras,
      SUM(CASE WHEN coletada = 1 AND raridade = 'brilhante' THEN 1 ELSE 0 END) AS brilhantes,
      SUM(favorite) AS favorites
    FROM stickers
    WHERE owner = ?;`,
    [normalizedOwner]
  )

  const values = result.values?.[0] || {}
  return {
    total: Number(values.total || 0),
    collected: Number(values.collected || 0),
    raras: Number(values.raras || 0),
    brilhantes: Number(values.brilhantes || 0),
    favorites: Number(values.favorites || 0)
  }
}

export async function getLastCollectedStickers(owner: string, limit = 10, order: 'ASC' | 'DESC' = 'DESC') {
  const normalizedOwner = normalizeOwner(owner)
  if (!normalizedOwner) return []

  await ensureDatabase()

  const result = await getDb().query(
    `SELECT * FROM stickers WHERE owner = ? AND coletada = 1 AND collected_at IS NOT NULL
       ORDER BY collected_at ${order}
       LIMIT ?;`,
    [normalizedOwner, limit]
  )

  return (result.values || []).map((item) => ({
    ...item,
    coletada: item.coletada === 1,
    favorite: item.favorite === 1,
    collected_at: item.collected_at || null
  }))
}

export async function getContactList() {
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
