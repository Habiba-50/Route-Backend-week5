import { db } from "../../DB/connection.db.js";

async function totalSold() {
  const query = `SELECT SA_quantity_sold , P_name , P_price , P_stock_quantity FROM sales RIGHT JOIN products ON P_id = SA_productID;`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { totalSold };