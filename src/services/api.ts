import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
});

export interface UserRecord {
  id: string;
  discordId: string;
  githubUsername: string;
  score: number;
  rank?: number;
}

export interface LeaderboardRow {
  rank: number;
  githubUsername: string;
  score: number;
}

export interface EventRecord {
  id: string;
  userId: string;
  type: string;
  points: number;
  createdAt: string;
  githubUsername?: string;
}

export async function fetchUsers(): Promise<UserRecord[]> {
  try {
    const response = await api.get("/users");
    return response.data?.users ?? response.data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error ?? "Failed to fetch users.");
    }
    throw new Error("Failed to fetch users.");
  }
}

export async function fetchLeaderboard(): Promise<LeaderboardRow[]> {
  try {
    const response = await api.get("/leaderboard");
    console.log(response, "Leaderboard API response");

    return response.data?.leaderboard ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error ?? "Failed to fetch leaderboard.");
    }
    throw new Error("Failed to fetch leaderboard.");
  }
}

export async function fetchEvents(): Promise<EventRecord[]> {
  try {
    const response = await api.get("/events");
    return response.data?.events ?? response.data ?? [];
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.error ?? "Failed to fetch events.");
    }
    throw new Error("Failed to fetch events.");
  }
}

export default {
  fetchUsers,
  fetchLeaderboard,
  fetchEvents,
};
