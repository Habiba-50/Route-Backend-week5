import { db } from "../../DB/connection.db.js";

async function neverSold() {
  const query = `SELECT * FROM products LEFT JOIN sales ON SA_productID = P_id WHERE SA_productID IS NULL;`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { neverSold };
