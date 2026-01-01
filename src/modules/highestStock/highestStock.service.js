import { db } from "../../DB/connection.db.js";

async function highestStock() {
  const query = `SELECT P_ID, P_name, P_stock_quantity FROM Products ORDER BY P_stock_quantity DESC LIMIT 1;`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { highestStock };