import axios from "axios";
import { useQuery } from "@tanstack/react-query";

const api = axios.create({ baseURL: "http://localhost:5000/api" });

// Overview stats
export const useStats = () =>
  useQuery(["stats"], async () => (await api.get("/stats")).data);

// Traffic chart
export const useTraffic = (range) =>
  useQuery(["traffic", range], async () =>
    (await api.get("/traffic", { params: { range } })).data
  );

// Error chart
export const useErrors = () =>
  useQuery(["errors"], async () => (await api.get("/errors")).data);

// Logs table
export const useLogs = (filters) =>
  useQuery(["logs", filters], async () =>
    (await api.get("/logs", { params: filters })).data
  );

// Patterns
export const usePatterns = () =>
  useQuery(["patterns"], async () => (await api.get("/patterns")).data);

// LLM Explanation
export const getLLMExplanation = async (patternId) =>
  (await api.get(`/patterns/${patternId}/explain`)).data;
