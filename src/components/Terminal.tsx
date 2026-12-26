"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { TERMINAL_COMMANDS, TERMINAL_INTRO_COMMANDS, TERMINAL_SHORTCUTS } from "@/content/terminal";

type TerminalLine = {
  id: number;
  kind: "command" | "response";
  text: string;
};

const MAX_INPUT_LENGTH = 60;

function responseFor(command: string): string {
  const name = command.split(/\s+/)[0];
  if (Object.hasOwn(TERMINAL_COMMANDS, name)) {
    return TERMINAL_COMMANDS[name];
  }
  return `Onbekend commando: "${command}". Typ help voor de lijst.`;
}

const INITIAL_LINES: TerminalLine[] = TERMINAL_INTRO_COMMANDS.flatMap((command) => [
  { kind: "command" as const, text: `$ ${command}` },
  { kind: "response" as const, text: TERMINAL_COMMANDS[command] },
]).map((line, index) => ({ ...line, id: index }));

export function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const nextLineId = useRef(INITIAL_LINES.length);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) {
      return;
    }
    body.scrollTop = body.scrollHeight;
  }, [lines]);

  function run(rawInput: string) {
    const command = rawInput.trim().toLowerCase();
    if (command === "clear") {
      setLines([]);
      return;
    }

    const newLines: TerminalLine[] = [
      { id: nextLineId.current++, kind: "command", text: `$ ${command}` },
    ];
    if (command) {
      newLines.push({ id: nextLineId.current++, kind: "response", text: responseFor(command) });
    }
    setLines((current) => [...current, ...newLines]);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      run(input);
      setInput("");
      return;
    }
    if (event.key === "Backspace") {
      event.preventDefault();
      setInput((current) => current.slice(0, -1));
      return;
    }
    if (event.key.length === 1 && input.length < MAX_INPUT_LENGTH) {
      event.preventDefault();
      setInput((current) => current + event.key);
    }
  }

  return (
    <div
      className="term"
      tabIndex={0}
      role="group"
      aria-label="Terminal. Typ een commando en druk op Enter, of kies een commando met de knoppen eronder."
      onKeyDown={handleKeyDown}
    >
      <div className="term-bar">melle@hapert: ~/cv</div>
      <div className="term-body" ref={bodyRef}>
        <div aria-live="polite">
          {lines.map((line) => (
            <div
              key={line.id}
              className={line.kind === "command" ? "term-command" : "term-response"}
            >
              {line.text}
            </div>
          ))}
        </div>
        <div className="term-line">
          $ <span>{input}</span>
          <span className="caret" aria-hidden="true" />
        </div>
      </div>
      <div className="chips">
        {TERMINAL_SHORTCUTS.map((command) => (
          <button key={command} type="button" onClick={() => run(command)}>
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
