import { useState } from "react";
import { askGemini } from "@/lib/gemini";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { MessageCircle, Send } from "lucide-react";

type ChatMsg = { role: 'user' | 'assistant'; text: string };

export const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    { role: 'assistant', text: 'Namaste! Ask me about any Indian heritage site.' }
  ]);

  const send = async () => {
    const q = input.trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: 'user', text: q }]);
    setInput("");
    setLoading(true);
    try {
      const a = await askGemini(q);
      setMessages((m) => [...m, { role: 'assistant', text: a }]);
    } catch (e) {
      setMessages((m) => [...m, { role: 'assistant', text: 'Sorry, the guide is unavailable right now.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button className="fixed bottom-10 right-10 z-50 rounded-full p-7 bg-gradient-heritage hover:shadow-heritage shadow-lg">
          <MessageCircle className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[90vw] sm:w-[420px] p-0 flex flex-col">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Heritage Guide</SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`max-w-[85%] ${m.role === 'user' ? 'ml-auto text-right' : ''}`}>
              <div className={`${m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card text-foreground'} rounded-lg px-3 py-2 shadow-soft`}>{m.text}</div>
            </div>
          ))}
          {loading && <div className="text-xs text-muted-foreground">Thinking…</div>}
        </div>
        <div className="p-3 border-t flex items-center gap-2">
          <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about a site…" onKeyDown={(e) => e.key === 'Enter' && send()} />
          <Button onClick={send} disabled={loading} className="shrink-0">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

