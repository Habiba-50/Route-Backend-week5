import mysql2 from "mysql2/promise";

export const db = mysql2
  .createConnection({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    database: "retail_store",
  })
  .catch((err) => {
    console.error("Fail to connect", err);
  });

// db.connect((err) => {
//   if (err) {
//     console.error("Error connecting to the database:", err);
//     return;
//   } else {
//     console.log("Connected to the MySQL database 😎");
//   }
// });
