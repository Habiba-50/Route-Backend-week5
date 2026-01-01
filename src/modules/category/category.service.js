import { db } from "../../DB/connection.db.js";

// 1 - Create Category Column in Products Table

// async function createCategory() {
//   const query = `ALTER TABLE Products ADD COLUMN P_category VARCHAR(255)`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { createCategory };
    
// -----------------------------------------------------------------

// 2 - Remove Category Column from Products Table

async function removeCategory() {
  const query = `ALTER TABLE Products DROP COLUMN P_category`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { removeCategory };
