import { db } from "../../DB/connection.db.js";

// 1 - Add a supplier

// async function addSupplier() {
//   const query = `INSERT INTO suppliers (S_name, S_contact_number)
// VALUES ('FreshFoods', '01001234567');`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { addSupplier };

// ------------------------------------------------------------------

// 2- following 3 products to the Products table
// async function addProducts() {
//   const query = `INSERT INTO products (P_name, P_price, P_stock_quantity, P_supplierID)
// VALUES ('Milk', 15.00, '50' , 2),
//        ('Bread', 10.00, '30', 2),
//        ('Eggs', 20.00, '40', 2);`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { addProducts };

//---------------------------------------------------------

// sale 2 units of Milk

// async function saleMilk() {
//   const query = `INSERT INTO sales (SA_sale_date, SA_quantity_sold, SA_productID)
// VALUES ('2025-05-20', '2' , 1)`;
//   const connection = await db;
//   const result = await connection.execute(query);
//   return result;
// }

// export { saleMilk };
