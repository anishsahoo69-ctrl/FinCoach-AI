import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  Bot,
  User,
  Sparkles,
  AlertCircle,
  ArrowRight,
  TrendingUp,
  ShieldCheck,
  Lightbulb,
  PieChart,
  HelpCircle,
} from 'lucide-react';
import { Card, Button, Input, Badge } from '../../components/ui';
import api from '../../services/api';
import formatCurrency from '../../utils/formatCurrency';

const QUICK_PROMPTS = [
  'How should I budget my ₹15,000 monthly pocket money?',
  'What is the 50/30/20 rule and how do I apply it as a student?',
  'How do I build a ₹25,000 Emergency Fund in 6 months?',
  'What are low-risk SIPs for college beginners?',
];

const SMART_TIPS = [
  {
    title: 'Pay Yourself First',
    desc: 'Transfer 20% to savings on the day income arrives before discretionary expenses.',
  },
  {
    title: 'Avoid Unplanned EMIs',
    desc: 'Only finance essential academic tools; avoid gadget loans exceeding 1 month stipend.',
  },
  {
    title: 'Track UPI Micro-Spends',
    desc: 'Small ₹30–₹50 chai/snack taps accumulate to ₹1,500+ monthly if unmonitored.',
  },
];

export const AIFinanceCoach = () => {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your FinCoach AI Assistant. Ask me anything about managing your monthly pocket money, allocating your 50/30/20 budget, or building emergency savings.',
      timestamp: new Date(),
    },
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend) => {
    const q = textToSend || inputVal;
    if (!q.trim() || loading) return;

    const userMsg = { sender: 'user', text: q.trim(), timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      const { data } = await api.post('/ai/chat', { message: q.trim() });
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: data.reply || 'Here is your personalized guidance: Review your current category budgets and set up automatic transfers for peace of mind.',
          suggestedActions: data.suggestedActions,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'I could not connect to the coaching service right now. Please try asking again in a moment!',
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#111827] dark:text-white tracking-tight">
            AI Finance Coach
          </h2>
          <p className="text-xs text-[#64748B] dark:text-[#9CA3AF] mt-0.5">
            Context-aware intelligence for everyday student budgeting, investing, and savings guidance.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="success" size="sm" dot>
            Engine Active
          </Badge>
          <Badge variant="primary" size="sm">
            Trained for Students
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Financial Context & Smart Tips */}
        <div className="lg:col-span-4 space-y-4">
          {/* Financial Snapshot Card */}
          <Card className="p-5 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
              <span className="text-xs font-bold text-[#111827] dark:text-white flex items-center gap-1.5">
                <PieChart className="w-4 h-4 text-[#625BEE]" />
                Financial Snapshot
              </span>
              <span className="text-[10px] text-[#64748B] dark:text-[#9CA3AF]">Live Context</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">Health Score:</span>
                <span className="font-bold text-[#16A34A]">88 / 100</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">Savings Ratio:</span>
                <span className="font-bold text-[#625BEE]">38% of Inflow</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B] dark:text-[#9CA3AF]">Active SIPs:</span>
                <span className="font-semibold text-[#111827] dark:text-white">2 Goals Funded</span>
              </div>
            </div>
          </Card>

          {/* Smart Financial Tips */}
          <Card className="p-5 space-y-3">
            <span className="text-xs font-bold text-[#111827] dark:text-white flex items-center gap-1.5 pb-2 border-b border-[#E5E7EB] dark:border-[#1F2937]">
              <Lightbulb className="w-4 h-4 text-[#F59E0B]" />
              Smart Financial Principles
            </span>

            <div className="space-y-3">
              {SMART_TIPS.map((tip) => (
                <div key={tip.title} className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#1F2937]/50 border border-[#E5E7EB] dark:border-[#1F2937] text-xs space-y-1">
                  <span className="font-bold text-[#111827] dark:text-white block">
                    {tip.title}
                  </span>
                  <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF] leading-relaxed">
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Side: Chat Interface */}
        <Card className="lg:col-span-8 p-6 flex flex-col h-[600px]">
          {/* Chat Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#E5E7EB] dark:border-[#1F2937]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#625BEE] text-white flex items-center justify-center shrink-0 shadow-xs">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] dark:text-white leading-tight">
                  FinCoach Advisor
                </h3>
                <p className="text-[11px] text-[#64748B] dark:text-[#9CA3AF]">
                  Direct advice without banking sales pitches
                </p>
              </div>
            </div>
            <Badge variant="neutral" size="sm">Confidential & Private</Badge>
          </div>

          {/* Messages Flow */}
          <div className="flex-1 overflow-y-auto py-4 space-y-3">
            {messages.map((m, idx) => {
              const isAi = m.sender === 'ai';
              return (
                <div
                  key={idx}
                  className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
                >
                  {isAi && (
                    <div className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#625BEE] dark:bg-[#625BEE]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] rounded-2xl p-3.5 text-xs leading-relaxed ${
                      isAi
                        ? 'bg-[#F8FAFC] dark:bg-[#1F2937] text-[#111827] dark:text-white border border-[#E5E7EB] dark:border-[#1F2937]'
                        : 'bg-[#625BEE] text-white shadow-xs'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{m.text}</p>
                    <span
                      className={`text-[9px] block text-right mt-1.5 opacity-60`}
                    >
                      {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}

            {loading && (
              <div className="flex gap-3 items-center text-xs text-[#64748B] dark:text-[#9CA3AF]">
                <div className="w-7 h-7 rounded-lg bg-[#EEF2FF] text-[#625BEE] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="p-3 rounded-2xl bg-[#F8FAFC] dark:bg-[#1F2937] border border-[#E5E7EB] dark:border-[#1F2937]">
                  <span className="animate-pulse">Analyzing your question...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="pt-2 pb-3 border-t border-[#E5E7EB] dark:border-[#1F2937]">
            <p className="text-[10px] font-semibold text-[#94A3B8] uppercase tracking-wider mb-2">
              Suggested Questions
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="px-3 py-1.5 rounded-full text-xs bg-[#F1F5F9] dark:bg-[#1F2937] text-[#64748B] dark:text-[#9CA3AF] hover:bg-[#EEF2FF] hover:text-[#625BEE] dark:hover:bg-[#625BEE]/20 dark:hover:text-white border border-[#E5E7EB] dark:border-[#1F2937] shrink-0 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 pt-2 border-t border-[#E5E7EB] dark:border-[#1F2937]"
          >
            <input
              type="text"
              placeholder="Ask a question about budgeting, taxes, saving, or student loans..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              className="flex-1 py-2.5 px-4 text-xs rounded-xl border border-[#E5E7EB] dark:border-[#1F2937] bg-white dark:bg-[#111827] text-[#111827] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#625BEE]"
              disabled={loading}
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={loading}
              disabled={!inputVal.trim()}
              icon={<Send className="w-4 h-4" />}
            >
              Ask
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default AIFinanceCoach;
