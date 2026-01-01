import { db } from "../../DB/connection.db.js";

async function updateContactNum() {
  const query = `ALTER TABLE Suppliers MODIFY COLUMN S_contact_number VARCHAR(15);`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { updateContactNum };