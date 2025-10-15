import type { Task } from "../entities/task.js";

export interface ITaskRepository {
  getAll(): Promise<Task[]>;
  getById(id: number): Promise<Task | null>;
  add(task: Task): Promise<Task>;
  update(task: Task): Promise<Task>;
  delete(id: number): Promise<void>;
}
