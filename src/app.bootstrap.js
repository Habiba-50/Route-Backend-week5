// import { createCategory } from './modules/index.js';
// import { removeCategory } from './modules/index.js';
// import { updateContactNum } from './modules/index.js';
// import { nullProName } from "./modules/index.js";
// import { addSupplier  } from "./modules/index.js";
// import { addProducts } from "./modules/index.js";
// import { saleMilk } from "./modules/index.js";
// import { updateBread } from "./modules/index.js";
// import { deleteEggs } from "./modules/index.js";
import { totalSoldRouter } from "./modules/index.js";
import { highestStockRouter } from "./modules/index.js";
import { searchSuppliersRouter } from "./modules/index.js";
import { neverSoldRouter } from "./modules/index.js";
import { allSalesRouter } from "./modules/index.js";
// import { createUser } from "./modules/index.js";
// import { grantPermissions } from "./modules/index.js";
// import { revokeUpdate } from "./modules/index.js";
// import { deletePermission } from "./modules/index.js";
import express from "express";

function bootstrap() {
  // createCategory();
  //  removeCategory();
  // updateContactNum();
  // nullProName();
  // addSupplier();
    //   addProducts();
    // saleMilk();
    // updateBread();
    // deleteEggs();
  
    // createUser();
    // grantPermissions();
    // revokeUpdate();
    // deletePermission();


  const app = express();
  const port = 3000;

    app.use(express.json());

    app.use("/total", totalSoldRouter);
    app.use("/highest", highestStockRouter);
    app.use("/search", searchSuppliersRouter);
    app.use("/never", neverSoldRouter);
    app.use("/all", allSalesRouter);

  app.get("/", (req, res) => res.send("Hello World!"));
  app.listen(port, () => console.log(`Example app listening on port ${port}!`));
}

export default bootstrap;
