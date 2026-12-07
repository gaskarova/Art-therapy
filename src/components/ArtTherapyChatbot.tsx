import {useEffect, useRef, useState, type FormEvent, type KeyboardEvent} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {
  Calendar,
  MessageCircle,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import type {Language} from '../types';
import {toWhatsAppDigits} from '../utils/oshTime';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  retryText?: string;
}

interface ArtTherapyChatbotProps {
  lang: Language;
  studioPhone: string;
  onJumpToBooking: () => void;
}

function detectMessageLanguage(text: string, fallback: Language): Language {
  if (/[өүңӨҮҢ]/.test(text)) return 'ky';
  if (/[а-яА-ЯёЁ]/.test(text)) {
    return fallback === 'ky' ? 'ky' : 'ru';
  }
  if (/[a-zA-Z]/.test(text)) return 'en';
  return fallback;
}

const CHAT_COPY: Record<
  Language,
  {
    fabLabelOpen: string;
    fabLabelClose: string;
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    sendLabel: string;
    resetLabel: string;
    bookingLinkLabel: string;
    whatsappLabel: string;
    typingLabel: string;
    errorFallback: string;
    errorBusy: string;
    retryLabel: string;
    suggestions: string[];
  }
> = {
  ky: {
    fabLabelOpen: 'Арт-кеңешчи менен маектешүү',
    fabLabelClose: 'Маекти жабуу',
    title: '«Боёк» Арт-кеңешчи',
    subtitle: 'Ош студиясы · КЫР / РУС / ENG',
    welcome:
      'Саламатсызбы! Мен Ош шаарындагы «Боёк» арт-терапия студиясынын жардамчысымын. Кыргыз, орус же англис тилдеринде жооп берем. Сессиялар, KGS баалар же жазылуу боюнча кандай сурооңуз бар?',
    placeholder: 'Сурооңузду жазыңыз (KY / RU / EN)...',
    sendLabel: 'Жөнөтүү',
    resetLabel: 'Жаңы маек',
    bookingLinkLabel: 'Жазылуу',
    whatsappLabel: 'WhatsApp',
    typingLabel: 'Жооп даярдалууда',
    errorFallback:
      'Кечиресиз, азыр байланыш үзгүлтүккө учурады. Бир аздан кийин кайталап көрүңүз же WhatsApp аркылуу жазыңыз.',
    errorBusy:
      'AI кызматы убактылуу ашыкча жүктөлүүдө. Кайра аракет кылып көрүңүз же WhatsApp аркылуу түз жазыңыз.',
    retryLabel: 'Кайра аракет кылуу',
    suggestions: [
      'Жеке сессия канча сом турат?',
      'Оштогу дарегиңиз кайда?',
      'Биринчи сессия кандай өтөт?',
    ],
  },
  ru: {
    fabLabelOpen: 'Открыть чат с арт-консультантом',
    fabLabelClose: 'Закрыть чат',
    title: 'Арт-консультант «Боёк»',
    subtitle: 'Студия в Оше · КЫР / РУС / ENG',
    welcome:
      'Здравствуйте! Я бережный помощник студии арт-терапии «Боёк» в городе Ош. С удовольствием отвечу на кыргызском, русском или английском языке — расскажите, что вас интересует?',
    placeholder: 'Напишите ваш вопрос (KY / RU / EN)...',
    sendLabel: 'Отправить',
    resetLabel: 'Новый диалог',
    bookingLinkLabel: 'Записаться',
    whatsappLabel: 'WhatsApp',
    typingLabel: 'Печатает ответ',
    errorFallback:
      'Извините, сейчас не удалось получить ответ сервера. Попробуйте ещё раз или напишите нам в WhatsApp.',
    errorBusy:
      'ИИ-сервис временно перегружен. Пожалуйста, нажмите «Повторить» через пару секунд или напишите в WhatsApp.',
    retryLabel: 'Повторить',
    suggestions: [
      'Сколько стоит индивидуальная сессия?',
      'Где находится студия в Оше?',
      'Нужно ли уметь рисовать?',
    ],
  },
  en: {
    fabLabelOpen: 'Open art therapy chat assistant',
    fabLabelClose: 'Close chat assistant',
    title: 'Boyok Art Guide',
    subtitle: 'Osh Studio · KY / RU / EN',
    welcome:
      'Hello, and welcome to Boyok Art Therapy Studio in Osh. I can reply in Kyrgyz, Russian, or English—feel free to ask about sessions, KGS pricing, Osh (UTC+6) hours, or how a first visit feels.',
    placeholder: 'Ask anything in KY, RU, or EN...',
    sendLabel: 'Send',
    resetLabel: 'New chat',
    bookingLinkLabel: 'Book',
    whatsappLabel: 'WhatsApp',
    typingLabel: 'Composing reply',
    errorFallback:
      'I am sorry, I could not reach the studio assistant right now. Please try again in a moment or message us on WhatsApp.',
    errorBusy:
      'The AI service is temporarily experiencing high demand. Please retry in a moment or message us directly on WhatsApp.',
    retryLabel: 'Retry',
    suggestions: [
      'What are the session fees in KGS?',
      'Where in Osh are you located?',
      'What happens in a first clay session?',
    ],
  },
};

export function ArtTherapyChatbot({
  lang,
  studioPhone,
  onJumpToBooking,
}: ArtTherapyChatbotProps) {
  const copy = CHAT_COPY[lang];
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, isLoading, isOpen]);

  const sendMessage = async (rawText: string, isRetry = false) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const cleanExisting = messages.filter((m) => !m.isError);
    let nextHistory: ChatMessage[];

    if (isRetry) {
      nextHistory = cleanExisting;
      setMessages(cleanExisting);
    } else {
      const userMsg: ChatMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      nextHistory = [...cleanExisting, userMsg];
      setMessages((prev) => [...prev.filter((m) => !m.isError), userMsg]);
      setInputValue('');
    }

    setIsLoading(true);
    const errLang = detectMessageLanguage(trimmed, lang);
    const errCopy = CHAT_COPY[errLang];

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({role: m.role, text: m.text})),
          studioPhone,
          siteLanguage: lang,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
        code?: string;
      };

      if (!response.ok || !data.reply) {
        const isBusy = response.status === 503 || response.status === 429;
        throw new Error(isBusy ? 'BUSY' : data.error || 'Chat request failed');
      }

      const modelMsg: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err) {
      const isBusy = err instanceof Error && err.message === 'BUSY';
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'model',
        text: isBusy ? errCopy.errorBusy : errCopy.errorFallback,
        isError: true,
        retryText: trimmed,
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(inputValue);
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const whatsappUrl = `https://wa.me/${toWhatsAppDigits(studioPhone)}`;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="art-therapy-chat-panel"
            aria-label={copy.title}
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: 14, scale: 0.96}
            }
            animate={
              prefersReducedMotion
                ? {opacity: 1}
                : {opacity: 1, y: 0, scale: 1}
            }
            exit={
              prefersReducedMotion
                ? {opacity: 0}
                : {opacity: 0, y: 12, scale: 0.96}
            }
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] h-[min(560px,calc(100dvh-6.25rem))] bg-[#FAF6EF] border border-[#D8CCE8] rounded-xl shadow-xl flex flex-col overflow-hidden origin-bottom-right"
          >
            {/* Header in soft lavender */}
            <div className="bg-[#EDE4F6] border-b border-[#D8CCE8] px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-full bg-[#FAF6EF] border border-[#CFC0E3] flex items-center justify-center shrink-0">
                  <span className="font-display text-sm font-semibold text-[#4A3768]">
                    Б
                  </span>
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-[#2A1F3D] truncate">
                    {copy.title}
                  </h2>
                  <p className="text-[11px] text-[#5D4C7B] truncate">
                    {copy.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label={copy.resetLabel}
                    title={copy.resetLabel}
                    className="w-9 h-9 rounded-md flex items-center justify-center text-[#4A3768] hover:bg-[#E2D5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5F4987]"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={copy.fabLabelClose}
                  className="w-9 h-9 rounded-md flex items-center justify-center text-[#4A3768] hover:bg-[#E2D5F1] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5F4987]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Area on warm cream */}
            <div
              ref={scrollContainerRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5"
            >
              {/* Friendly Welcome Message */}
              <div className="flex justify-start">
                <div className="max-w-[86%] rounded-xl rounded-tl-xs bg-[#F2EBF9] border border-[#E0D4EF] px-3.5 py-2.5 text-sm text-[#2A1F3D] leading-relaxed">
                  {copy.welcome}
                </div>
              </div>

              {/* Starter Suggestion Buttons before first message */}
              {messages.length === 0 && (
                <div className="pt-1 flex flex-col items-start gap-2">
                  {copy.suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      onClick={() => void sendMessage(suggestion)}
                      className="text-left text-xs font-medium text-[#4A3768] bg-[#FFFDF9] hover:bg-[#EFE7F7] border border-[#D8CCE8] rounded-lg px-3 py-2 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5F4987]"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}

              {/* Conversation History */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user'
                        ? 'rounded-tr-xs bg-[#664E8D] text-white'
                        : msg.isError
                          ? 'rounded-tl-xs bg-[#FDF1F1] border border-[#E8C5C5] text-[#7A2727]'
                          : 'rounded-tl-xs bg-[#F2EBF9] border border-[#E0D4EF] text-[#2A1F3D]'
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.isError && msg.retryText && (
                      <button
                        type="button"
                        onClick={() => void sendMessage(msg.retryText!, true)}
                        className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline hover:opacity-80 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{copy.retryLabel}</span>
                      </button>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex justify-start" aria-live="polite">
                  <div
                    aria-label={copy.typingLabel}
                    className="rounded-xl rounded-tl-xs bg-[#F2EBF9] border border-[#E0D4EF] px-4 py-3 flex items-center gap-1.5"
                  >
                    {[0, 1, 2].map((dot) => (
                      <motion.span
                        key={dot}
                        className="w-1.5 h-1.5 rounded-full bg-[#6D5596]"
                        animate={
                          prefersReducedMotion
                            ? {opacity: 0.7}
                            : {opacity: [0.35, 1, 0.35], y: [0, -3, 0]}
                        }
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          delay: dot * 0.16,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Studio Links Strip */}
            <div className="px-4 py-2 bg-[#F4EEF9] border-t border-[#E4DAEE] flex items-center justify-between gap-2 text-xs shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onJumpToBooking();
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-[#4A3768] hover:text-[#2A1F3D] py-1 px-2 rounded-md hover:bg-[#E7DBF3] transition-colors whitespace-nowrap cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>{copy.bookingLinkLabel}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#4A3768] hover:text-[#2A1F3D] py-1 px-2 rounded-md hover:bg-[#E7DBF3] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>
                  {copy.whatsappLabel} ({studioPhone})
                </span>
              </a>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#FFFDF9] border-t border-[#DFD3EE] flex items-end gap-2 shrink-0"
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={copy.placeholder}
                aria-label={copy.placeholder}
                className="flex-1 min-h-[42px] max-h-24 px-3 py-2.5 bg-[#FAF6EF] border border-[#D8CCE8] rounded-lg text-sm text-[#2A1F3D] placeholder:text-[#7B6B96] focus:outline-none focus:border-[#664E8D] resize-none"
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                aria-label={copy.sendLabel}
                className="w-[42px] h-[42px] rounded-lg bg-[#664E8D] hover:bg-[#533D78] disabled:bg-[#CFC3E0] disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#664E8D]"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Elegant Floating Chat Button in Bottom-Right Corner */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? copy.fabLabelClose : copy.fabLabelOpen}
        aria-expanded={isOpen}
        whileHover={prefersReducedMotion ? undefined : {scale: 1.04}}
        whileTap={prefersReducedMotion ? undefined : {scale: 0.96}}
        transition={{duration: 0.15}}
        className="w-14 h-14 rounded-full bg-gradient-to-br from-[#F3ECF9] to-[#FAF6EF] border border-[#C9B7DF] text-[#4A3768] shadow-lg hover:shadow-xl flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#664E8D]"
      >
        {isOpen ? (
          <X className="w-6 h-6" strokeWidth={1.9} />
        ) : (
          <MessageCircle className="w-6 h-6" strokeWidth={1.9} />
        )}
      </motion.button>
    </div>
  );
}
