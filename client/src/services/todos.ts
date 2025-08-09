import { api } from "@lib/axios";
import { Todo } from "@types";

/** Expected backend routes (example)
 * GET    /api/todos
 * POST   /api/todos                body: { text }
 * PUT    /api/todos/:id/toggle
 * PUT    /api/todos/:id            body: { text }
 * DELETE /api/todos/:id
 * DELETE /api/todos?completed=1    // clear completed (or custom route)
 */

export const todoApi = {
  async list(): Promise<Todo[]> {
    const { data } = await api.get("/api/todos");
    return data;
  },
  async create(text: string): Promise<Todo> {
    const { data } = await api.post("/api/todos", { text });
    return data;
  },
  async toggle(id: string): Promise<Todo> {
    const { data } = await api.put(`/api/todos/${id}/toggle`);
    return data;
  },
  async updateText(id: string, text: string): Promise<Todo> {
    const { data } = await api.put(`/api/todos/${id}`, { text });
    return data;
  },
  async remove(id: string): Promise<void> {
    await api.delete(`/api/todos/${id}`);
  },
  async clearCompleted(): Promise<void> {
    await api.delete(`/api/todos`, { params: { completed: 1 } });
  },
};
