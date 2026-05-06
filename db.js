const sqlite3 = require("sqlite3").verbose()

const db = new sqlite3.Database("./jwt.db", (err) => {
    if (err) console.error(err.message)
    console.log("Conectado a la base de datos SQLite")
})

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            name TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `)
})

module.exports = db