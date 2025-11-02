'use client';
import { httpClient } from '@/api/raHttpClient';
import type { DataProvider, GetListParams } from 'react-admin';

const BASE = (process.env.NEXT_PUBLIC_WEBSERVER_URL ?? '') + '/api/v1/admin';

function normalizeFilterValue(v: unknown): string {
  if (v === null || v === undefined) return '';
  if (v instanceof Date) return v.toISOString();
  if (typeof v === 'object') {
    const anyObj = v as Record<string, unknown>;
    if ('id' in anyObj && anyObj.id != null) return String(anyObj.id);
    return JSON.stringify(anyObj);
  }
  return String(v);
}

function buildQuery(resource: string, params: GetListParams): string {
  const { page, perPage } = params.pagination ?? { page: 1, perPage: 25 };
  const { field, order }  = params.sort ?? { field: 'id', order: 'ASC' };

  const qs = new URLSearchParams();

  qs.set('page', String(page - 1));
  qs.set('size', String(perPage));
  if (field) qs.append('sort', `${field},${order.toLowerCase()}`);

  const filters = params.filter ?? {};
  Object.entries(filters).forEach(([key, value]) => {
    if (value === null || value === undefined || value === '') return;

    if (Array.isArray(value)) {
      value.forEach(v => qs.append(key, normalizeFilterValue(v)));
    } else {
      qs.append(key, normalizeFilterValue(value));
    }
  });

  return `${BASE}/${resource}?${qs.toString()}`;
}

export const springDataProvider: DataProvider = {
  async getList(resource, params) {
    const url = buildQuery(resource, params);
    const { json } = await httpClient(url);
    return { data: json.content, total: json.page.totalElements };
  },

  getOne: async (resource, { id }) => {
    const { json } = await httpClient(`${BASE}/${resource}/${id}`);
    return { data: json };
  },

  create: async (resource, { data }) => {
    const { json } = await httpClient(`${BASE}/${resource}`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
    return { data: json };
  },

  update: async (resource, { id, data }) => {
    const { json } = await httpClient(`${BASE}/${resource}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
    return { data: json };
  },

  delete: async (resource, { id }) => {
    await httpClient(`${BASE}/${resource}/${id}`, { method: 'DELETE' });
    return { data: { id } };
  },
} as unknown as DataProvider;