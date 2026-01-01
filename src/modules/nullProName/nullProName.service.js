import { db } from "../../DB/connection.db.js";

async function nullProName() {
  const query = `ALTER TABLE Products MODIFY COLUMN P_name VARCHAR(255) NOT NULL;`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { nullProName };