"use client";

import React, { useEffect, useRef, useState } from "react";
import { getChatProvider, demoWillFind, type ChatTurn } from "@/lib/chat/provider";
import { ragBus } from "@/lib/chat/ragBus";

interface Msg {
  id: number;
  who: "me" | "bot";
  text: string;
  sources?: string[];
  pending?: boolean;
}

const SUGGESTIONS = ["What AI systems has he shipped?", "Which payment gateways?", "Is he available to relocate?", "Why Forward Deployed?"];
const provider = getChatProvider();

/** "Ask my AI about me" — demo answers today, a real RAG endpoint later (see lib/chat/provider.ts). */
export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { id: 0, who: "bot", text: "Hi! I answer questions about Kamal's work, using only his CV, case studies and articles. What would you like to know?" },
  ]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);

  useEffect(() => {
    ragBus.setOpen(open);
    if (!open) return;
    // don't pop the phone keyboard over the panel; focus the input on desktop only
    if (matchMedia("(hover: hover)").matches) inputRef.current?.focus();
    else dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        fabRef.current?.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: 1e6 });
  }, [msgs]);

  const ask = async (q: string) => {
    const question = q.trim();
    if (!question || busy) return;
    const history: ChatTurn[] = msgs.filter((m) => !m.pending && m.id !== 0).map((m) => ({ role: m.who === "me" ? "user" : "assistant", content: m.text }));
    const meId = idRef.current++;
    const botId = idRef.current++;
    setMsgs((m) => [...m, { id: meId, who: "me", text: question }, { id: botId, who: "bot", text: "", pending: true }]);
    setBusy(true);
    ragBus.fire(question, provider.demo ? demoWillFind(question) : true);
    try {
      const a = await provider.ask(question, history);
      setMsgs((m) => m.map((x) => (x.id === botId ? { id: botId, who: "bot", text: a.answer, sources: a.sources } : x)));
    } catch {
      setMsgs((m) => m.map((x) => (x.id === botId ? { id: botId, who: "bot", text: "Something went wrong. Please email kamal.s.sroor@gmail.com instead." } : x)));
    } finally {
      setBusy(false);
    }
  };

  const asked = msgs.length > 1;

  return (
    <>
      <button ref={fabRef} type="button" className="chat-fab" aria-expanded={open} aria-controls="chat" onClick={() => setOpen((o) => !o)}>
        <span className="dot" aria-hidden="true"><i /></span><span>Ask my AI<span className="fab-long"> about me</span></span>
      </button>
      <div ref={dialogRef} tabIndex={-1} className={open ? "chat open" : "chat"} id="chat" role="dialog" aria-modal="false" aria-labelledby="chat-title" hidden={!open}>
        <div className="chat-head">
          <div>
            <h2 id="chat-title">Kamal&apos;s AI assistant</h2>
            <p>RAG over my CV, projects and articles</p>
          </div>
          <button type="button" aria-label="Close chat" onClick={() => { setOpen(false); fabRef.current?.focus(); }}>×</button>
        </div>
        <div className="rag-wrap" aria-hidden="true">
          <canvas className="scene3d rag3d" data-scene="rag" />
          <div className="rag-cap" data-rag-cap="">140 chunks indexed · CV, case studies, articles</div>
        </div>
        <div className="msgs" ref={listRef} aria-live="polite">
          {msgs.map((m) => (
            <div key={m.id} className={`msg ${m.who}`}>
              {m.pending ? (
                <span className="typing" aria-label="Typing"><i /><i /><i /></span>
              ) : (
                <>
                  {m.text}
                  {!!m.sources?.length && <span className="src">source: {m.sources.join(", ")}</span>}
                </>
              )}
            </div>
          ))}
        </div>
        {!asked && (
          <div className="sugg">
            {SUGGESTIONS.map((s) => <button type="button" key={s} onClick={() => ask(s)}>{s}</button>)}
          </div>
        )}
        <form onSubmit={(e) => { e.preventDefault(); const v = inputRef.current?.value ?? ""; if (inputRef.current) inputRef.current.value = ""; ask(v); }}>
          <label htmlFor="chat-in" className="sr-only">Your question</label>
          <input id="chat-in" ref={inputRef} placeholder="Ask about Kamal's experience…" autoComplete="off" enterKeyHint="send" maxLength={300} />
          <button type="submit" aria-label="Send question" disabled={busy}>→</button>
        </form>
        {provider.demo && <p className="note">Demo — answers are canned. The live version calls the real RAG service.</p>}
      </div>
    </>
  );
}
