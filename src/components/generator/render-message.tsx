'use client';

import type { UseChatHelpers } from '@ai-sdk/react';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { useStickToBottom } from 'use-stick-to-bottom';
import AiResponse from './text/ai-response';
import UserMessage from './text/user-message';

type PropsType = {
  useChat: UseChatHelpers & {
    addToolResult: ({
      toolCallId,
      result,
    }: {
      toolCallId: string;
      result: unknown;
    }) => void;
  };
  isThinking: boolean;
};

export function RenderMessage({ useChat, isThinking }: PropsType) {
  const { messages, setMessages, reload, error } = useChat;
  const { contentRef, scrollRef } = useStickToBottom();

  useEffect(() => {
    if (error?.message.includes('Incorrect API')) {
      toast.error('Incorrect API key provided', {
        description: 'Please check your API key and try again.',
      });
    }
  }, [error]);

  const isEmpty = messages.length === 0;

  return (
    <div
      className="flex-[1_1_0] overflow-y-auto custom-scrollbar px-5 pt-12 pb-6 md:px-12"
      ref={scrollRef}
    >
      <div
        className="text-gray-800 dark:text-white/90 space-y-6 max-w-none prose dark:prose-invert"
        ref={contentRef}
      >
        {isEmpty && (
          <div className="flex flex-col items-center justify-center text-center py-12 md:py-20">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-500/20 dark:to-blue-500/20 flex items-center justify-center mb-6 shadow-lg shadow-primary-500/10">
                <svg className="w-10 h-10 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-400 border-2 border-white dark:border-dark-secondary animate-pulse" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white/90 mb-3">
              Selamat Datang di Chatbot Peraturan
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md mb-8 leading-relaxed">
              Tanyakan seputar peraturan, kebijakan, dan regulasi pendidikan tinggi di Indonesia.
              Saya siap membantu Anda menemukan jawaban yang akurat.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-w-lg w-full">
              {[
                { icon: '📚', text: 'Apa saja jenis peraturan pendidikan tinggi?' },
                { icon: '🎓', text: 'Jelaskan tentang akreditasi perguruan tinggi' },
                { icon: '📋', text: 'Bagaimana proses pengajuan keberatan?' },
                { icon: '🏛️', text: 'Apa itu standar nasional pendidikan tinggi?' },
              ].map((item) => (
                <button
                  key={item.text}
                  onClick={() => {
                    const form = document.querySelector('form');
                    const textarea = document.querySelector('textarea');
                    if (textarea) {
                      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                        window.HTMLTextAreaElement.prototype,
                        'value'
                      )?.set;
                      nativeInputValueSetter?.call(textarea, item.text);
                      textarea.dispatchEvent(new Event('input', { bubbles: true }));
                      textarea.dispatchEvent(new Event('change', { bubbles: true }));
                    }
                  }}
                  className="group text-left p-4 rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-white/5 text-sm text-gray-700 dark:text-gray-300 hover:border-primary-300 dark:hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-500/10 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
                >
                  <span className="text-lg mb-1.5 block">{item.icon}</span>
                  <span className="line-clamp-2">{item.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, messageIdx) => {
          const isUser = message.role === 'user';

          return (
            <div key={message.id} className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
              {/* Avatar */}
              <div className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center ${
                isUser
                  ? 'bg-gradient-to-br from-primary-500 to-blue-500 text-white'
                  : 'bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-500/20 dark:to-blue-500/20'
              }`}>
                {isUser ? (
                  <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                ) : (
                  <svg className="w-4.5 h-4.5 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                )}
              </div>

              {/* Message Content */}
              <div className={`flex-1 min-w-0 ${isUser ? 'flex flex-col items-end' : ''}`}>
                {message.parts.map((part, i) => {
                  if (part.type === 'text') {
                    if (isUser) {
                      return (
                        <UserMessage
                          key={`${message.id}-${i}`}
                          message={part.text}
                          showActions={
                            messages.length - 1 === messageIdx ||
                            messages.length - 2 === messageIdx
                          }
                          onEdit={async (newMessage) => {
                            setMessages((prev) => {
                              return prev.map((prevMsg) => {
                                if (prevMsg.id !== message.id) return prevMsg;
                                return {
                                  ...prevMsg,
                                  parts: prevMsg.parts?.map((p) => ({
                                    ...p,
                                    text: newMessage,
                                  })),
                                };
                              });
                            });
                            reload();
                          }}
                        />
                      );
                    }

                    return (
                      <AiResponse
                        key={`${message.id}-${i}`}
                        response={part.text}
                      />
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          );
        })}

        {isThinking && (
          <div className="flex gap-3">
            <div className="flex-shrink-0 w-9 h-9 rounded-full bg-gradient-to-br from-primary-100 to-blue-100 dark:from-primary-500/20 dark:to-blue-500/20 flex items-center justify-center">
              <svg className="w-4.5 h-4.5 text-primary-500 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="bg-white dark:bg-white/5 shadow-theme-xs rounded-2xl rounded-tl-sm px-4 py-3 border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                  Sedang memproses jawaban...
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
