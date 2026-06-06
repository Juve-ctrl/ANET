import { apiClient } from "@/api/client";
import type { PaginatedResponse } from "@/types";

export type QueryParams = Record<string, string | number | boolean | undefined>;

export class ApiBaseService<TEntity, TCreatePayload, TUpdatePayload> {
  constructor(private readonly resourcePath: string) {}

  async list(params?: QueryParams): Promise<PaginatedResponse<TEntity>> {
    const response = await apiClient.get<PaginatedResponse<TEntity>>(this.resourcePath, { params });
    return response.data;
  }

  async get(id: string): Promise<TEntity> {
    const response = await apiClient.get<TEntity>(`${this.resourcePath}/${id}`);
    return response.data;
  }

  async create(payload: TCreatePayload): Promise<TEntity> {
    const response = await apiClient.post<TEntity>(this.resourcePath, payload);
    return response.data;
  }

  async update(id: string, payload: TUpdatePayload): Promise<TEntity> {
    const response = await apiClient.patch<TEntity>(`${this.resourcePath}/${id}`, payload);
    return response.data;
  }

  async remove(id: string): Promise<void> {
    await apiClient.delete(`${this.resourcePath}/${id}`);
  }
}
