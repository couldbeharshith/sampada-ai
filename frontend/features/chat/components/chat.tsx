"use client";

import { useChat } from "@ai-sdk/react";
import type { Message } from "ai";
import { useRef, useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatHeader } from "./chat-header";
import dynamic from "next/dynamic";
import { MultimodalInput } from "./multimodal-input";
import { SuggestedActions } from "./suggested-actions";
import { generateChatTitle, saveMessages } from "../actions";
import { models } from "../lib/ai/models";
import { useConversationsContext } from "../hooks/conversations-context";

const Messages = dynamic(() => import("./messages").then((module) => module.Messages), {
  loading: () => <div role="status" className="flex-1 p-6 text-sm text-muted-foreground">Opening conversation…</div>,
});

interface ChatProps {
  id: string;
  title: string;
  initialInput: string;
  initialMessages: Message[];
}

export function Chat({ id, title, initialInput, initialMessages }: ChatProps) {
  const [selectedModel, setSelectedModel] = useState<string>(models[0].value);
  const [savingMessage, setSavingMessage] = useState(false);
  const [savingReply, setSavingReply] = useState(false);
  const sending = useRef(false);
  const composerForm = useRef<HTMLFormElement>(null);
  const restoreComposerFocus = useRef(false);
  const [sendError, setSendError] = useState("");
  const [unsaved, setUnsaved] = useState<Message>();
  const { conversations, refreshConversations } = useConversationsContext();
  const currentTitle = conversations.find((conversation) => conversation.id === id)?.title ?? title;

  const { messages, input, setInput, append, reload, status, error, stop } = useChat({
    id,
    initialMessages,
    initialInput,
    experimental_throttle: 32,
    api: "/api/chat",
    experimental_prepareRequestBody: ({ messages }) => ({ messages, selectedModel }),
    onFinish: async (message) => {
      setSavingReply(true);
      try {
        await saveMessages([message], id);
        void refreshConversations();
      } catch {
        setUnsaved(message);
      } finally {
        setSavingReply(false);
      }
    },
  });

  const responding = status === "submitted" || status === "streaming";
  const busy = responding || savingMessage || savingReply;

  async function send(content: string) {
    const text = content.trim();
    if (!text || busy || sending.current || unsaved) return;
    sending.current = true;
    setSavingMessage(true);
    setSendError("");
    const message: Message = { id: crypto.randomUUID(), role: "user", content: text };
    try {
      try {
        await saveMessages([message], id);
      } catch {
        setInput(text);
        setSendError("Your message could not be saved. Try sending it again.");
        return;
      } finally {
        setSavingMessage(false);
      }
      setInput("");
      void refreshConversations();
      if (!messages.some((previous) => previous.role === "user")) {
        void generateChatTitle(id).then(refreshConversations).catch(() => {});
      }
      restoreComposerFocus.current = !messages.length && Boolean(composerForm.current?.contains(document.activeElement));
      await append(message);
    } finally {
      sending.current = false;
    }
  }

  async function retrySave() {
    if (!unsaved || savingReply) return;
    setSavingReply(true);
    try {
      await saveMessages([unsaved], id);
      setUnsaved(undefined);
      void refreshConversations();
    } catch {
      setUnsaved(unsaved);
    } finally {
      setSavingReply(false);
    }
  }

  const composer = (
    <div className="w-full">
      {(sendError || error || unsaved) && (
        <div role="alert" className="mb-3 flex items-center gap-2 rounded-xl border border-destructive/25 bg-destructive/5 px-3 py-2 text-sm">
          <CircleAlert className="size-4 shrink-0 text-destructive" aria-hidden />
          <span className="flex-1">{sendError || (unsaved ? "This response hasn’t been saved to history." : formatChatError(error))}</span>
          {unsaved ? <Button type="button" size="sm" variant="outline" disabled={savingReply} onClick={() => void retrySave()}>Save again</Button> :
            error && !sendError && <Button type="button" size="sm" variant="outline" disabled={busy} onClick={() => void reload()}>Retry</Button>}
        </div>
      )}
      <MultimodalInput
        formRef={composerForm}
        focusOnMount={Boolean(messages.length) && restoreComposerFocus.current}
        value={input}
        setInput={setInput}
        handleSubmit={(event) => { event.preventDefault(); void send(input); }}
        busy={busy || Boolean(unsaved)}
        readOnly={savingMessage}
        responding={responding}
        onStop={stop}
        modelState={{ selectedModel, setSelectedModel }}
      />
    </div>
  );

  return (
    <div className="flex h-full min-w-0 flex-col">
      <ChatHeader title={currentTitle} />
      {messages.length ? (
        <>
          <Messages messages={messages} isLoading={status === "submitted"} />
          <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 sm:px-6">
            {composer}
            <p className="mt-2 text-center text-xs text-muted-foreground">Verify important figures and policy details with the original source.</p>
          </div>
        </>
      ) : (
        <main className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
          <div className="mx-auto w-full max-w-3xl px-4 py-4 sm:px-6 sm:py-8 lg:pt-12">
            <section aria-labelledby="research-heading" className="research-desk">
              <div className="research-engraving" aria-hidden />
              <div className="relative">
                <h1 id="research-heading" className="font-display text-balance text-[clamp(1.75rem,3vw,2.375rem)] leading-[1.12] tracking-[-.035em]">What are you researching?</h1>
                <p className="mt-2 text-[0.8125rem] leading-relaxed opacity-85">Research Indian markets, companies, and insurance policies.</p>
              </div>
              <div className="relative mt-4 text-foreground sm:mt-5">{composer}</div>
            </section>
            <SuggestedActions onSelect={send} disabled={busy} />
          </div>
        </main>
      )}
    </div>
  );
}

function formatChatError(error: Error | undefined) {
  const message = error?.message ?? "";
  try {
    const payload = JSON.parse(message);
    if (typeof payload.error === "string") return payload.error;
  } catch {
    if (message.startsWith("The model or")) return message;
  }
  return "The response was interrupted. You can retry.";
}
