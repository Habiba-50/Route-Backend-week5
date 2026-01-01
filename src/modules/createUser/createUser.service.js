import { db } from "../../DB/connection.db.js";

// 1 - create user:

async function createUser() {
  const query = `CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'strong_password';`;
  const connection = await db;
  const result = await connection.execute(query);
  return result;
}

export { createUser };

// 2- Permissions to the user:

// async function grantPermissions() {
//   const query = `GRANT SELECT, INSERT, UPDATE ON retail_store.* TO 'store_manager'@'localhost';`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { grantPermissions };

// 3 - Revoke UPDATE permission from the user:

// async function revokeUpdate() {
//   const query = `REVOKE UPDATE ON retail_store.* FROM 'store_manager'@'localhost';`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { revokeUpdate };

// 4 - DELETE Permission to the user:

// async function deletePermission() {
//   const query = `GRANT DELETE ON retail_store.Sales TO 'store_manager'@'localhost';`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { deletePermission };