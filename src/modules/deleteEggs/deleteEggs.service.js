import { db } from "../../DB/connection.db.js";

async function deleteEggs() {
  const query = `DELETE FROM Products WHERE P_name = 'Eggs';`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { deleteEggs };