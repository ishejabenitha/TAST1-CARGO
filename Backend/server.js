import mongoose from "mongoose";
import connect from "./connect.js";
import furnitureSchema from "./models/FurnitureModels.js";
import Manager from "./models/ManagerModels.js";
import furnitureRoutes from "./routes/FurnitureRoutes.js"
import managerRoutes from "./routes/ManagerRoutes.js"
import importSchema from "./routes/ImportRoutes.js";
 import Import from "./models/ImportModel.js";
 import ExportModels from "./models/ExportModels.js";
 import Export from "./routes/ExportRoutes.js";
 
import express from "express";
import cors from "cors";

const app = express();

app.use(express.json());
app.use(cors());
app.use('/API',furnitureRoutes);
app.use("/MANAGER", managerRoutes);
app.use("/IMPORT",importSchema);
app.use("/EXPORT", Export);


app.listen(5000, () => {
    console.log(`http://localhost:5000`);
});

export default app;