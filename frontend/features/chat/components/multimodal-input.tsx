"use client";

import type { FormEvent, Ref } from "react";
import { ArrowUp, LoaderCircle, Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVoiceRecorder } from "../hooks/use-voice-recorder";
import { models } from "../lib/ai/models";
import { ModelSelector } from "./model-selector";

interface MultimodalInputProps {
  formRef: Ref<HTMLFormElement>;
  focusOnMount: boolean;
  value: string;
  setInput: (value: string) => void;
  handleSubmit: (event: FormEvent<HTMLFormElement>) => void;
  busy: boolean;
  readOnly: boolean;
  responding: boolean;
  onStop: () => void;
  modelState: {
    selectedModel: string;
    setSelectedModel: (model: string) => void;
  };
}

export function MultimodalInput({
  formRef, focusOnMount, value, setInput, handleSubmit, busy, readOnly, responding, onStop, modelState,
}: MultimodalInputProps) {
  const { isRecording, isProcessing, startRecording, stopRecording, error } = useVoiceRecorder({
    onTranscription: (text) => setInput(value ? `${value} ${text}` : text),
  });

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="overflow-hidden rounded-[0.625rem] bg-card shadow-[0_2px_8px_#0000001a] transition-shadow focus-within:ring-2 focus-within:ring-ring motion-reduce:transition-none">
      <textarea
        autoFocus={focusOnMount}
        value={value}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Ask a question or paste a document link…"
        aria-label="Message"
        readOnly={readOnly}
        rows={1}
        className="block min-h-11 max-h-40 w-full [field-sizing:content] resize-none bg-transparent px-3 py-2.5 text-base leading-6 sm:text-sm outline-none placeholder:text-muted-foreground"
        onKeyDown={(event) => {
          if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            if (!busy && !isRecording && !isProcessing) event.currentTarget.form?.requestSubmit();
          }
        }}
      />
      {error && <p role="alert" className="px-4 text-xs text-destructive">{error}</p>}
      <div className="flex items-center justify-between gap-2 px-1.5 pb-1.5">
        <ModelSelector models={models} {...modelState} />
        <div className="flex items-center gap-1">
          <Button type="button" size="icon" variant={isRecording ? "destructive" : "ghost"}
            className="rounded-full" disabled={isProcessing || (busy && !isRecording)}
            aria-label={isRecording ? "Stop recording" : isProcessing ? "Transcribing audio" : "Voice input"}
            onClick={isRecording ? stopRecording : startRecording}>
            {isProcessing ? <LoaderCircle className="animate-spin" /> : isRecording ? <Square /> : <Mic />}
          </Button>
          {responding ? (
            <Button type="button" size="icon" variant="outline" className="rounded-full" onClick={onStop} aria-label="Stop response">
              <Square />
            </Button>
          ) : (
            <Button type="submit" size="icon" className="rounded-full" disabled={busy || !value.trim() || isRecording || isProcessing} aria-label="Send message">
              {busy ? <LoaderCircle className="animate-spin" /> : <ArrowUp />}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
