import express from "express";
import bodyParser from "body-parser";
import taskRoutes from "../src/presentation/routes/taskRoutes";

const app = express();
app.use(bodyParser.json());

app.use("/api/tasks", taskRoutes);

const port = 7104;
app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
