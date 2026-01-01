import { db } from "../../DB/connection.db.js";

async function allSales() {
  const query = `SELECT P_name , SA_sale_date FROM sales LEFT JOIN products ON SA_productID = P_id;`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { allSales };