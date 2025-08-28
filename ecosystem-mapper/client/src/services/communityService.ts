import api from './api';
import { Community } from '../types';

export const communityService = {
  async getCommunities() {
    const response = await api.get('/communities');
    return response.data.data;
  },

  async getCommunity(id: string): Promise<Community> {
    const response = await api.get(`/communities/${id}`);
    return response.data.data;
  },

  async createCommunity(data: Partial<Community>) {
    const response = await api.post('/communities', data);
    return response.data.data;
  },

  async updateCommunity(id: string, data: Partial<Community>) {
    const response = await api.put(`/communities/${id}`, data);
    return response.data.data;
  },

  async deleteCommunity(id: string) {
    await api.delete(`/communities/${id}`);
  },

  async joinCommunity(id: string) {
    const response = await api.post(`/communities/${id}/join`);
    return response.data.data;
  },

  async leaveCommunity(id: string) {
    await api.post(`/communities/${id}/leave`);
  },
};