import axios from "axios";
import type { Proposal, ProposeRequest } from "../types";

const api = axios.create({
  baseURL: "http://localhost:8000/api/v1",
  headers: { "Content-Type": "application/json" },
});

export const createProposal = async (
  data: ProposeRequest,
): Promise<Proposal> => {
  const response = await api.post<Proposal>("/propose", data);
  return response.data;
};

export const getProposal = async (id: string): Promise<Proposal> => {
  const response = await api.get<Proposal>(`/propose/${id}`);
  return response.data;
};

export const getHistory = async (): Promise<Proposal[]> => {
  const response = await api.get<Proposal[]>("/history");
  return response.data;
};

export const deleteProposal = async (id: string): Promise<void> => {
  await api.delete(`/history/${id}`);
};

export const toggleSave = async (id: string): Promise<Proposal> => {
  const response = await api.patch<Proposal>(`/history/${id}/toggle-save`);
  return response.data;
};

export const rateProposal = async (
  id: string,
  rating: number,
): Promise<Proposal> => {
  const response = await api.patch<Proposal>(`/history/${id}/rate`, { rating });
  return response.data;
};
