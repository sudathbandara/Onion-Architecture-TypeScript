import { Request, Response } from "express";
import { TaskService } from "../../application/services/TaskService";

export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  async getAll(req: Request, res: Response) {
    const tasks = await this.taskService.getAllTasks();
    res.json(tasks);
  }

  async create(req: Request, res: Response) {
    const { title } = req.body;
    const task = await this.taskService.createTask(title);
    res.status(201).json(task);
  }
}
