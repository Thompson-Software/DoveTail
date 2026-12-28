import {useCallback, useEffect, useRef, useState} from 'react';
import {
  ChatFeedback,
  ChatMessage,
  ConversationList,
  PromptInput,
  ScrollAnchor,
  ThinkingIndicator,
  cn,
} from '@dovetail/ui';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

const canned: Record<string, Message[]> = {
  c1: [
    {id: 'm1', role: 'user', text: 'Summarize the migration guide in three bullets.'},
    {
      id: 'm2',
      role: 'assistant',
      text: 'The guide moves in three beats: inventory what you have, migrate the tokens first because everything visual depends on them, then port screens one at a time behind a flag. The punchline: tokens first, screens second, pride intact.',
    },
  ],
  c2: [
    {id: 'm3', role: 'user', text: 'Why is my dark mode flashbang-ing users on load?'},
    {
      id: 'm4',
      role: 'assistant',
      text: 'Classic FOUC-of-justice: the theme class is applied after first paint. Inline the theme resolution script in the document head — before the body renders — and the first paint is already correct.',
    },
  ],
  c3: [],
};

const replies = [
  'Noted. In a real deployment this is where the model would earn its keep — the wiring, the streaming, and the feedback row are already real.',
  'Understood. The composer, scroll anchoring, and conversation switching you just used are the actual product; this reply is the placeholder.',
];

export interface ChatAppPageProps {
  className?: string;
}

/** The conversation template — sidebar of conversations, message thread,
 *  composer with streaming states. The sim: sending appends your message,
 *  shows the thinking indicator, then streams a canned reply. Swap the sim
 *  for your model call and keep everything else. */
export function ChatAppPage({className}: ChatAppPageProps) {
  const [active, setActive] = useState('c1');
  const [threads, setThreads] = useState(canned);
  const [pending, setPending] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const replyIndex = useRef(0);

  useEffect(() => {
    if (!pending) return;
    const t = setTimeout(() => {
      setPending(false);
      setStreaming(true);
      const text = replies[replyIndex.current++ % replies.length];
      setThreads((th) => ({
        ...th,
        [active]: [...(th[active] ?? []), {id: `r${Date.now()}`, role: 'assistant', text}],
      }));
      setTimeout(() => setStreaming(false), 900);
    }, 1100);
    return () => clearTimeout(t);
  }, [pending, active]);

  const messages = threads[active] ?? [];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [atBottom, setAtBottom] = useState(true);

  const onScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setAtBottom(el.scrollHeight - el.scrollTop - el.clientHeight < 48);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (el && atBottom) el.scrollTop = el.scrollHeight;
  }, [messages, pending, atBottom]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
      setAtBottom(true);
    }
  }, [active]);

  return (
    <div className={cn('flex h-dvh w-full bg-surface', className)}>
      <aside className="hidden w-64 shrink-0 flex-col border-r border-border bg-subtle md:flex">
        <div className="border-b border-border px-4 py-3">
          <span className="font-semibold text-fg">Acme Chat</span>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-2">
          <ConversationList
            activeId={active}
            onSelect={setActive}
            items={[
              {id: 'c1', title: 'Migration guide summary', group: 'Today'},
              {id: 'c2', title: 'Dark mode flashbang', group: 'Today'},
              {id: 'c3', title: 'New conversation', group: 'Yesterday'},
            ]}
          />
        </div>
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <div className="relative min-h-0 flex-1">
          <div ref={scrollRef} onScroll={onScroll} className="h-full overflow-y-auto">
          <div className="mx-auto flex w-full max-w-2xl flex-col gap-5 px-4 py-6">
            {messages.length === 0 && (
              <p className="py-16 text-center text-sm text-fg-subtle">
                Nothing here yet — ask anything below.
              </p>
            )}
            {messages.map((m, i) => (
              <ChatMessage
                key={m.id}
                role={m.role}
                streaming={streaming && i === messages.length - 1 && m.role === 'assistant'}
                actions={m.role === 'assistant' ? <ChatFeedback /> : undefined}>
                {m.text}
              </ChatMessage>
            ))}
            {pending && <ThinkingIndicator label="Thinking" />}
          </div>
          </div>
          <ScrollAnchor
            visible={!atBottom}
            onClick={() => {
              const el = scrollRef.current;
              if (el) el.scrollTop = el.scrollHeight;
            }}
            className="absolute bottom-4 left-1/2 -translate-x-1/2"
          />
        </div>
        <div className="border-t border-border bg-surface px-4 py-3">
          <div className="mx-auto w-full max-w-2xl">
            <PromptInput
              placeholder="Message Acme…"
              streaming={streaming}
              onStop={() => setStreaming(false)}
              onSubmit={(value) => {
                setThreads((th) => ({
                  ...th,
                  [active]: [...(th[active] ?? []), {id: `u${Date.now()}`, role: 'user', text: value}],
                }));
                setPending(true);
              }}
            />
            <p className="mt-2 text-center text-xs text-fg-subtle">
              The model can be wrong. The scroll anchoring cannot.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
