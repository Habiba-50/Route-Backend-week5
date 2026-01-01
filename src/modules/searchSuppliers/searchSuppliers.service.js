import { db } from "../../DB/connection.db.js";

async function searchSuppliers(input) {
  const query = `SELECT * FROM suppliers WHERE S_name like ?;`;
  const connection = await db;
  const result = await connection.execute(query , [`%${input}%`]);
  return result;
}

export { searchSuppliers };
