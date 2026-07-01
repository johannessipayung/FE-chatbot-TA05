'use client';

import GeneratorInput from '@/components/generator/generator-input';
import { RenderMessage } from '@/components/generator/render-message';
import { GradientBlob } from '@/components/gradient-blob';
import { useChat } from '@ai-sdk/react';
import { createIdGenerator } from 'ai';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

type PropsType = {
  chatId?: string;
};

type CurrentUser = {
  id: number;
  name: string;
  email: string;
};

type HistoryMessage = {
  sender?: string;
  message_text?: string;
  text?: string;
  content?: string;
};

type HistoryResponse = {
  session?: {
    id_session?: number | string;
    session_title?: string;
    created_at?: string;
  } | null;
  messages?: HistoryMessage[];
};

function getMessageText(message: { parts?: Array<{ type: string; text?: string }> }): string {
  return (message.parts || [])
    .filter((part) => part.type === 'text' && typeof part.text === 'string')
    .map((part) => part.text || '')
    .join('')
    .trim();
}

export default function GeneratorChat({ chatId }: PropsType) {
  const router = useRouter();
  const [isThinking, setIsThinking] = useState(false);
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [sessionId, setSessionId] = useState<number | null>(() => {
    if (!chatId) return null;

    const parsed = Number(chatId);
    return Number.isNaN(parsed) ? null : parsed;
  });

  const chatKey = useMemo(() => {
    if (chatId) {
      return `chat-${chatId}`;
    }

    return `chat-${createIdGenerator({ prefix: 'draft' })()}`;
  }, [chatId]);

  const pendingQuestionRef = useRef('');
  const savedPairRef = useRef('');
  const loadedHistorySessionRef = useRef<number | null>(null);
  const historyHydratedRef = useRef(false);

  const chatHandler = useChat({
    id: chatKey,
    generateId: createIdGenerator({ prefix: 'msgc' }),
    sendExtraMessageFields: true,
    streamProtocol: 'text',
    onResponse: () => setIsThinking(false),
  });

  useEffect(() => {
    let isMounted = true;

    async function loadCurrentUser() {
      try {
        const response = await fetch('/api/auth/me', { credentials: 'include' });

        if (!response.ok) {
          if (isMounted) {
            setUser(null);
          }

          return;
        }

        const data = (await response.json()) as CurrentUser;

        if (isMounted) {
          setUser(data);
        }
      } catch (error) {
        console.error(error);

        if (isMounted) {
          setUser(null);
        }
      }
    }

    loadCurrentUser();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    async function loadHistory() {
      if (!sessionId || loadedHistorySessionRef.current === sessionId) {
        return;
      }

      try {
        const response = await fetch(`/api/chat/history/${sessionId}`, {
          credentials: 'include',
        });

        if (!response.ok) {
          return;
        }

        const data = (await response.json()) as HistoryResponse;
        const messages = Array.isArray(data?.messages) ? data.messages : [];

        if (!isMounted || messages.length === 0) {
          loadedHistorySessionRef.current = sessionId;
          return;
        }

        const mappedMessages = messages.flatMap((message, index) => {
          const text = String(message.message_text ?? message.text ?? message.content ?? '').trim();

          if (!text) {
            return [];
          }

          const sender = String(message.sender ?? '').toLowerCase();
          const role = sender.includes('assistant') || sender.includes('bot') || sender.includes('ai')
            ? 'assistant'
            : 'user';

          return [
            {
              id: `history-${sessionId}-${index}`,
              role,
              parts: [
                {
                  type: 'text' as const,
                  text,
                },
              ],
            },
          ];
        });

        chatHandler.setMessages(mappedMessages as never);
        savedPairRef.current = '';
        loadedHistorySessionRef.current = sessionId;
        historyHydratedRef.current = true;
      } catch (error) {
        console.error('Failed to load chat history:', error);
      }
    }

    loadHistory();

    return () => {
      isMounted = false;
    };
  }, [chatId, chatHandler, sessionId]);

  const createSession = useCallback(async (question: string) => {
    if (!user?.id) {
      return null;
    }

    const response = await fetch('/api/chat/session', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        user_id: user.id,
        session_title: question.trim().slice(0, 60) || 'Chat Baru',
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.error || 'Failed to create chat session');
    }

    const nextSessionId = Number(data?.session_id);

    if (Number.isNaN(nextSessionId)) {
      throw new Error('Invalid session id returned from server');
    }

    setSessionId(nextSessionId);

    if (!chatId) {
      router.replace(`/text-generator/${nextSessionId}`);
    }

    return nextSessionId;
  }, [chatId, router, user?.id]);

  const saveConversation = useCallback(async (question: string, answer: string) => {
    const activeSessionId = sessionId ?? (await createSession(question));

    if (!activeSessionId || !user?.id) {
      return;
    }

    const pairKey = `${activeSessionId}:${question}:${answer}`;

    if (savedPairRef.current === pairKey) {
      return;
    }

    const response = await fetch('/api/chat/save', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({
        user_id: user.id,
        session_id: activeSessionId,
        question,
        answer,
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(data?.error || 'Failed to save chat');
    }

    savedPairRef.current = pairKey;

    if (!sessionId && data?.session_id) {
      const returnedSessionId = Number(data.session_id);

      if (!Number.isNaN(returnedSessionId)) {
        setSessionId(returnedSessionId);
      }
    }
  }, [createSession, sessionId, user?.id]);

  useEffect(() => {
    if (chatHandler.status !== 'ready') {
      return;
    }

    if (historyHydratedRef.current && loadedHistorySessionRef.current === sessionId && !pendingQuestionRef.current) {
      return;
    }

    const lastUserMessage = [...chatHandler.messages].reverse().find((message) => message.role === 'user');
    const lastAssistantMessage = [...chatHandler.messages].reverse().find((message) => message.role === 'assistant');

    if (!lastUserMessage || !lastAssistantMessage) {
      return;
    }

    const question = getMessageText(lastUserMessage);
    const answer = getMessageText(lastAssistantMessage);

    if (!question || !answer) {
      return;
    }

    if (pendingQuestionRef.current && pendingQuestionRef.current.trim() !== question) {
      return;
    }

    saveConversation(question, answer).catch((error) => {
      console.error('Failed to persist chat:', error);
    });

    pendingQuestionRef.current = '';
  }, [chatHandler.messages, chatHandler.status, saveConversation]);

  return (
    <div className="contents">
      <RenderMessage useChat={chatHandler} isThinking={isThinking} />

      <div className="px-5 md:px-12">
        <form
          onSubmit={(event) => {
            const question = chatHandler.input.trim();

            if (!question) {
              event.preventDefault();
              return;
            }

            pendingQuestionRef.current = question;
            setIsThinking(true);
            chatHandler.handleSubmit(event);
          }}
        >
          <GeneratorInput
            value={chatHandler.input}
            onChange={chatHandler.handleInputChange}
          />
        </form>

        <GradientBlob />
      </div>
    </div>
  );
}