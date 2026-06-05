import { useState, useRef, useEffect } from 'react';
import { TopBar } from './components/TopBar';
import { InitialScreen } from './components/InitialScreen';
import { InputArea } from './components/InputArea';
import { ChatLog } from './components/ChatLog';

export default function App() {
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState<Record<number, string>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleNextStep = (nextStep: number, text?: string) => {
    if (text) {
      setMessages((prev) => ({ ...prev, [nextStep]: text }));
    }
    setStep(nextStep);
  };

  const handleStartChat = (text: string) => {
    if (text.trim()) {
      setMessages((prev) => ({ ...prev, [1]: text.trim() }));
    }
    setStep(1);
  };

  useEffect(() => {
    // Scroll with a small delay so DOM has time to render new content.
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  }, [step]);

  return (
    <div className="mx-auto w-full max-w-[390px] h-screen overflow-hidden bg-background flex flex-col relative shadow-2xl sm:border-x border-surface-variant/30">
      {step > 0 && <TopBar onBack={() => setStep(0)} />}
      
      <main className="flex-1 overflow-y-auto pb-32 no-scrollbar px-5 pt-20">
        {step === 0 ? (
          <InitialScreen onStart={handleStartChat} />
        ) : (
          <div className="flex flex-col gap-4">
             <ChatLog step={step} messages={messages} />
             <div ref={messagesEndRef} />
          </div>
        )}
      </main>

      <InputArea step={step} onNext={handleNextStep} onSend={handleStartChat} />
    </div>
  );
}
