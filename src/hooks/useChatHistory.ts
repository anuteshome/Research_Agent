"use client";

import { useCallback, useEffect, useState } from "react";
import type { AgentHistoryEntry, AgentId } from "@/types/agent";

const STORAGE_KEY = "urtms-ai-assistant-history-v1";
const MAX_ENTRIES = 50;

function readStoredHistory(): AgentHistoryEntry[] {
  if (typeof window === "undefined") {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AgentHistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function writeStoredHistory(entries: AgentHistoryEntry[]): void {
  if (typeof window === "undefined") {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully.
  }
}

export function addHistoryEntry<TResponse>(entry: {
  agentId: AgentId;
  agentName: string;
  query: string;
  response: TResponse;
}): void {
  const existing = readStoredHistory();
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  const nextEntry: AgentHistoryEntry<TResponse> = {
    id,
    agentId: entry.agentId,
    agentName: entry.agentName,
    query: entry.query,
    createdAt: new Date().toISOString(),
    response: entry.response,
  };

  writeStoredHistory([nextEntry, ...existing].slice(0, MAX_ENTRIES));
}

export function useChatHistory() {
  const [entries, setEntries] = useState<AgentHistoryEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setEntries(readStoredHistory());
    setIsLoaded(true);
  }, []);

  const removeEntry = useCallback((id: string) => {
    setEntries((current) => {
      const next = current.filter((item) => item.id !== id);
      writeStoredHistory(next);
      return next;
    });
  }, []);

  const clearHistory = useCallback(() => {
    setEntries([]);
    writeStoredHistory([]);
  }, []);

  return {
    entries,
    isLoaded,
    removeEntry,
    clearHistory,
  };
}
