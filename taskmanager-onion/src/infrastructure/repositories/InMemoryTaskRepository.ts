import type { ITaskRepository } from "../../domain/repositories/ITaskRepository.js";
import type { Task } from "../../domain/entities/task.js";

export class InMemoryTaskRepository implements ITaskRepository {
  private tasks: Task[] = [];

  async getAll(): Promise<Task[]> {
    return this.tasks;
  }

  async getById(id: number): Promise<Task | null> {
    return this.tasks.find(t => t.id === id) || null;
  }

  async add(task: Task): Promise<Task> {
    this.tasks.push(task);
    return task;
  }

  async update(task: Task): Promise<Task> {
    const index = this.tasks.findIndex(t => t.id === task.id);
    if (index >= 0) this.tasks[index] = task;
    return task;
  }

  async delete(id: number): Promise<void> {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
