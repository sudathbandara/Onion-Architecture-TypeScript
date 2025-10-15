import type { ITaskRepository } from "../../domain/repositories/ITaskRepository.js";
import type { Task } from "../../domain/entities/task.js";

export class TaskService {
  constructor(private readonly taskRepository: ITaskRepository) {}

  async getAllTasks(): Promise<Task[]> {
    return await this.taskRepository.getAll();
  }

  async createTask(title: string): Promise<Task> {
    const task: Task = {
      id: Date.now(),
      title,
      completed: false
    };
    return await this.taskRepository.add(task);
  }

  async completeTask(id: number): Promise<Task | null> {
    const existing = await this.taskRepository.getById(id);
    if (!existing) return null;

    existing.completed = true;
    return await this.taskRepository.update(existing);
  }
}
