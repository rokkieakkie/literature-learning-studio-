"use client";

import { useEffect, useRef, useState } from "react";
import { memoKey, recoveredMemo, type MemoRecord } from "./seventh-grade-memo-data";

const endpoint = "/api/material-memos/seventh-grade";
const syncKey = `${memoKey}:sync:v2`;
type Draft = { content: string; revision: number | null; pending: boolean };

export function useSeventhGradeMemo(enabled: boolean) {
  const [memo, setMemo] = useState(recoveredMemo);
  const [status, setStatus] = useState("Loading memo…");
  const [ready, setReady] = useState(false);
  const [conflict, setConflict] = useState<MemoRecord | null>(null);
  const draft = useRef<Draft>({ content: recoveredMemo, revision: null, pending: false });
  const busy = useRef(false);
  const conflicting = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loading = useRef(false);

  function cache() {
    try {
      localStorage.setItem(memoKey, draft.current.content);
      localStorage.setItem(syncKey, JSON.stringify(draft.current));
    } catch { /* Cloud saving still works when browser storage is unavailable. */ }
  }

  async function save() {
    if (busy.current || conflicting.current || !draft.current.pending || draft.current.revision === null) return;
    busy.current = true;
    const sent = { ...draft.current };
    setStatus("Saving…");
    let succeeded = false;
    try {
      const response = await fetch(endpoint, {
        method: "PUT", credentials: "same-origin", keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: sent.content, revision: sent.revision }),
      });
      if (response.status === 409) {
        const result = await response.json();
        if (result.memo?.content === sent.content) {
          // A prior save may have completed even if its response was interrupted.
          draft.current.revision = result.memo.revision;
          draft.current.pending = draft.current.content !== sent.content;
          cache();
          succeeded = true;
        } else {
          conflicting.current = true;
          setConflict(result.memo);
          setStatus("This memo changed elsewhere. Choose a version.");
        }
      } else {
        if (!response.ok) throw new Error("Save failed");
        const result: MemoRecord = await response.json();
        draft.current.revision = result.revision;
        draft.current.pending = draft.current.content !== sent.content;
        cache();
        succeeded = true;
      }
      if (succeeded) setStatus(draft.current.pending ? "Saving…" : "Saved");
    } catch {
      setStatus("Save pending. Reconnecting…");
    } finally {
      busy.current = false;
      if (succeeded && draft.current.pending) void save();
    }
  }

  async function load() {
    if (loading.current || busy.current || conflicting.current) return;
    loading.current = true;
    try {
      const response = await fetch(endpoint, { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) throw new Error("Load failed");
      const remote: MemoRecord = await response.json();
      if (typeof remote.content !== "string" || !Number.isSafeInteger(remote.revision)) throw new Error("Invalid memo");
      if (draft.current.pending && draft.current.content !== remote.content) {
        // Import an older browser memo only while the server still holds the
        // screenshot recovery, or retry a draft based on the current revision.
        if (draft.current.revision === remote.revision || (draft.current.revision === null && remote.revision === 1)) {
          draft.current.revision = remote.revision;
          cache();
          void save();
        } else {
          conflicting.current = true;
          setConflict(remote);
          setStatus("Two versions found. Choose one to keep.");
        }
      } else {
        draft.current = { content: remote.content, revision: remote.revision, pending: false };
        setMemo(remote.content);
        cache();
        setStatus("Saved");
      }
    } catch {
      setStatus("Offline. Your memo is on this device.");
    } finally {
      loading.current = false;
      setReady(true);
    }
  }

  useEffect(() => {
    if (!enabled) return;
    try {
      const saved = localStorage.getItem(syncKey);
      const legacy = localStorage.getItem(memoKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.content === "string" && (parsed.revision === null || Number.isSafeInteger(parsed.revision))) draft.current = parsed;
      } else if (legacy !== null) {
        // Preserve the original browser copy before synchronization.
        localStorage.setItem(`${memoKey}:legacy-backup`, legacy);
        const intentionalEmpty = localStorage.getItem(`${memoKey}:recovered:2026-11-17`) === "done";
        if (legacy.trim() || intentionalEmpty) draft.current = { content: legacy, revision: null, pending: legacy !== recoveredMemo };
      }
    } catch { /* Use the screenshot recovery if there is no readable local copy. */ }
    setMemo(draft.current.content);
    void load();
    const refresh = () => { if (document.visibilityState !== "hidden") void load(); };
    const flush = () => { if (draft.current.pending) void save(); };
    const visibility = () => document.visibilityState === "hidden" ? flush() : refresh();
    window.addEventListener("online", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pagehide", flush);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      flush();
      window.removeEventListener("online", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pagehide", flush);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [enabled]);

  function change(value: string) {
    setMemo(value);
    draft.current.content = value;
    draft.current.pending = true;
    cache();
    if (timer.current) clearTimeout(timer.current);
    if (!conflicting.current) setStatus("Saving…");
    timer.current = setTimeout(() => draft.current.revision === null ? void load() : void save(), 350);
  }

  function resolve(useCurrent: boolean) {
    if (!conflict) return;
    // Keep both versions locally before an explicit conflict resolution.
    try { localStorage.setItem(`${memoKey}:conflict-backup`, JSON.stringify({ local: draft.current, remote: conflict })); } catch {}
    draft.current = { content: useCurrent ? draft.current.content : conflict.content, revision: conflict.revision, pending: useCurrent };
    setMemo(draft.current.content);
    cache();
    conflicting.current = false;
    setConflict(null);
    if (useCurrent) void save();
    else setStatus("Saved memo loaded.");
  }

  return { memo, status, ready, conflict, change, flush: save, resolve };
}
