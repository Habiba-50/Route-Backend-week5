import { db } from "../../DB/connection.db.js";

async function updateBread() {
  const query = `UPDATE Products SET P_price = 25.00 WHERE P_name = 'Bread';`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { updateBread };