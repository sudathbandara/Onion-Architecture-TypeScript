import express from "express";
import { TaskController } from "../controllers/TaskController";
import { TaskService } from "../../application/services/TaskService";
import { InMemoryTaskRepository } from "../../infrastructure/repositories/InMemoryTaskRepository";

const router = express.Router();

// manual dependency injection
const repo = new InMemoryTaskRepository();
const service = new TaskService(repo);
const controller = new TaskController(service);

router.get("/", (req, res) => controller.getAll(req, res));
router.post("/", (req, res) => controller.create(req, res));

export default router;
