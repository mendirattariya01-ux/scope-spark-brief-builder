import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { AnalysisSource, ProjectBrief, ScopeAnalysis } from "./scope-types";

export interface ScopeSession {
  requestText: string;
  source: AnalysisSource;
  analysis: ScopeAnalysis;
  /** The brief as edited by the user; starts as a copy of analysis.brief. */
  brief: ProjectBrief;
  title: string;
  createdAt: string;
}

interface ScopeContextValue {
  session: ScopeSession | null;
  /** False until the saved session (if any) has been read in the browser. */
  ready: boolean;
  startSession: (input: { requestText: string; source: AnalysisSource; analysis: ScopeAnalysis }) => void;
  updateBrief: (patch: Partial<ProjectBrief>, title?: string) => void;
  resetBrief: () => void;
  clearSession: () => void;
}

const STORAGE_KEY = "scopecraft.session.v1";
const ScopeContext = createContext<ScopeContextValue | null>(null);

export function ScopeProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<ScopeSession | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) setSession(JSON.parse(raw) as ScopeSession);
    } catch {
      // ignore unreadable saved state
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      if (session) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      else sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // storage unavailable; the session still works in memory
    }
  }, [session, ready]);

  const startSession = useCallback<ScopeContextValue["startSession"]>(({ requestText, source, analysis }) => {
    setSession({
      requestText,
      source,
      analysis,
      brief: structuredClone(analysis.brief),
      title: analysis.projectTitle,
      createdAt: new Date().toISOString(),
    });
  }, []);

  const updateBrief = useCallback<ScopeContextValue["updateBrief"]>((patch, title) => {
    setSession((s) => (s ? { ...s, brief: { ...s.brief, ...patch }, title: title ?? s.title } : s));
  }, []);

  const resetBrief = useCallback(() => {
    setSession((s) => (s ? { ...s, brief: structuredClone(s.analysis.brief), title: s.analysis.projectTitle } : s));
  }, []);

  const clearSession = useCallback(() => setSession(null), []);

  const value = useMemo(
    () => ({ session, ready, startSession, updateBrief, resetBrief, clearSession }),
    [session, ready, startSession, updateBrief, resetBrief, clearSession],
  );
  return <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>;
}

export function useScope(): ScopeContextValue {
  const ctx = useContext(ScopeContext);
  if (!ctx) throw new Error("useScope must be used inside ScopeProvider");
  return ctx;
}
