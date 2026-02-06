const AdminDb = require("../config/db")
const { exec } = require("child_process")

const createDb = async (req, res) => {
    const { dbName } = req.body
    await AdminDb.query(`CREATE DATABASE ${dbName}`)
    res.json({ message: "Database created" })
}


const checkDb = async (req, res) => {
    const { dbName } = req.body;
  
    const result = await AdminDb.query(
      "SELECT 1 FROM pg_database WHERE datname=$1",
      [dbName]
    )
  
    if (result.rowCount === 0)
      return res.status(404).json({ error: "Not found" })
  
    res.json({ message: "Database exists" });
  }



  
const migrateDb = (req, res) => {
    const { sourceDb, targetDb } = req.body
  
    exec(`pg_dump -U postgres ${sourceDb} > dump.sql`, () => {
      exec(`psql -U postgres ${targetDb} < dump.sql`, () => {
        res.json({ message: "Migration done" })
      })
    })
}
  

module.exports = {
    createDb,
    checkDb,
    migrateDb
}