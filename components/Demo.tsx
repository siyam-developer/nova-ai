import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2, MessageSquare, Play, Volume2, VolumeX } from 'lucide-react';
import { Message } from '../types';

const Demo: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'video'>('chat');
  
  // Chat State
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', text: 'Hello! I am AI Nova. Ask me anything about code, creative writing, or data analysis.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Video State
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Scroll to bottom for chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (activeTab === 'chat') {
      scrollToBottom();
    }
  }, [messages, isTyping, activeTab]);

  // Auto-play video when in view
  useEffect(() => {
    if (activeTab === 'video' && videoRef.current) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              videoRef.current?.play().catch(() => {
                // Autoplay was prevented
                console.log('Autoplay prevented');
              });
            } else {
              videoRef.current?.pause();
            }
          });
        },
        { threshold: 0.5 }
      );

      observer.observe(videoRef.current);
      return () => observer.disconnect();
    }
  }, [activeTab]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking and responding
    setTimeout(() => {
      const responses = [
        "That's an interesting question. Based on my analysis, optimization is key for scalable systems.",
        "Here is a Python snippet that solves your problem:\n\n`def optimize(data):\n  return sorted(data)`",
        "I can definitely help with that. The market trends suggest a 15% growth in that sector.",
        "Generating image... Done! It features a futuristic cityscape with neon lights.",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        text: randomResponse
      };
      
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <section id="demo" className="py-24 bg-dark-900 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Try it yourself</h2>
            <p className="text-gray-400">Experience the speed and accuracy of our models in real-time.</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[650px] border border-white/10">
            {/* Tab Switcher Header */}
            <div className="bg-white/5 p-2 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3 px-3">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 text-sm font-mono text-gray-400 hidden sm:inline">nova-model-v2.5.ts</span>
              </div>
              
              <div className="flex p-1 bg-dark-950/50 rounded-lg">
                <button 
                  onClick={() => setActiveTab('chat')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                    activeTab === 'chat' ? 'bg-primary-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <MessageSquare size={14} /> Interactive Chat
                </button>
                <button 
                  onClick={() => setActiveTab('video')}
                  className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                    activeTab === 'video' ? 'bg-primary-600 text-white shadow-lg' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  <Play size={14} /> Video Demo
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 bg-dark-950/50 relative overflow-hidden">
              
              {activeTab === 'chat' ? (
                /* Chat Interface */
                <div className="h-full flex flex-col">
                  <div className="flex-1 p-6 overflow-y-auto space-y-6">
                    {messages.map((msg) => (
                      <div 
                        key={msg.id} 
                        className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          msg.role === 'ai' ? 'bg-primary-600' : 'bg-gray-700'
                        }`}>
                          {msg.role === 'ai' ? <Bot size={20} /> : <User size={20} />}
                        </div>
                        
                        <div className={`p-4 rounded-2xl max-w-[80%] ${
                          msg.role === 'ai' 
                            ? 'bg-dark-800 border border-white/5 text-gray-200 rounded-tl-none' 
                            : 'bg-primary-600 text-white rounded-tr-none'
                        }`}>
                          <p className="whitespace-pre-wrap leading-relaxed text-sm md:text-base">{msg.text}</p>
                        </div>
                      </div>
                    ))}
                    
                    {isTyping && (
                      <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center shrink-0">
                          <Bot size={20} />
                        </div>
                        <div className="bg-dark-800 border border-white/5 p-4 rounded-2xl rounded-tl-none">
                          <Loader2 size={20} className="animate-spin text-gray-400" />
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Input Area */}
                  <div className="p-4 bg-dark-900 border-t border-white/10">
                    <form onSubmit={handleSend} className="relative">
                      <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask AI Nova anything..."
                        className="w-full bg-dark-800 border border-white/10 rounded-xl py-4 pl-6 pr-14 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
                      />
                      <button 
                        type="submit"
                        disabled={!input.trim() || isTyping}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-primary-600 hover:bg-primary-500 rounded-lg text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send size={18} />
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                /* Video Interface */
                <div className="h-full w-full relative group">
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    src="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-screen-close-up-1728-large.mp4"
                    loop
                    playsInline
                    muted={isMuted}
                    poster="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop"
                  />
                  
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-transparent to-transparent opacity-60"></div>

                  {/* Video Controls */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-10">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 rounded-full bg-primary-600/90 backdrop-blur flex items-center justify-center text-white">
                         <Play size={20} fill="currentColor" />
                       </div>
                       <div>
                         <h4 className="font-bold text-white">AI Code Generation</h4>
                         <p className="text-sm text-gray-300">Real-time processing demo</p>
                       </div>
                    </div>
                    
                    <button 
                      onClick={toggleMute}
                      className="w-10 h-10 rounded-full bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                    >
                      {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                  </div>

                  {/* Auto-play Badge */}
                  <div className="absolute top-6 right-6 px-3 py-1 rounded-full bg-black/50 backdrop-blur border border-white/10 text-xs font-medium text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                    Auto-playing
                  </div>
                </div>
              )}

            </div>
          </div>
          
          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              {activeTab === 'chat' 
                ? 'AI can make mistakes. Consider checking important information.'
                : 'Video demonstrates actual performance on Enterprise plan.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Demo;