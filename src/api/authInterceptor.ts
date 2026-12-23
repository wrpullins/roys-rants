import { client } from "./generated/.kubb/client";
import { hasActiveSession, useAuthStore } from "../hooks/useAuthStore";

client.interceptors.request.use((config) => {
  const session = useAuthStore.getState();
  if (hasActiveSession(session)) {
    config.headers.set("Authorization", `Bearer ${session.token}`);
  }
  return config;
});

