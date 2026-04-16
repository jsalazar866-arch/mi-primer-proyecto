import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, Image, Sparkles, Bot, User, Copy, ThumbsUp, ThumbsDown } from 'lucide-react';
import { useAIStore } from '../store';

export default function AIAssistant() {
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);
  const { conversations, addMessage, isProcessing, setProcessing, suggestions } = useAIStore();

  const sampleMessages = [
    { id: 1, role: 'assistant', content: '¡Hola! Soy tu asistente de IA personal. ¿En qué puedo ayudarte hoy?', timestamp: new Date() }
  ];

  const quickActions = [
    { icon: Sparkles, label: 'Generar ideas', prompt: 'Ayúdame a generar ideas para' },
    { icon: Bot, label: 'Resumir texto', prompt: 'Resume el siguiente texto:' },
    { icon: CheckSquare, label: 'Crear tarea', prompt: 'Crea una tarea para' },
    { icon: BookOpen, label: 'Aprender algo', prompt: 'Enséñame sobre' }
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    
    addMessage({ 
      id: Date.now(), 
      role: 'user', 
      content: input, 
      timestamp: new Date() 
    });
    setInput('');
    setProcessing(true);

    setTimeout(() => {
      addMessage({
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Gracias por tu mensaje. Estoy procesando tu solicitud y te proporcionaré una respuesta detallada en breve.',
        timestamp: new Date()
      });
      setProcessing(false);
    }, 1500);
  };

  return (
    <div className="ai-assistant">
      <div className="chat-container">
        {/* Header */}
        <header className="chat-header">
          <div className="header-content">
            <div className="ai-avatar">
              <Bot size={32} />
            </div>
            <div>
              <h1>Nexus AI Assistant</h1>
              <p className="status">
                <span className="status-dot"></span>
                En línea - Multimodal
              </p>
            </div>
          </div>
        </header>

        {/* Messages */}
        <div className="messages-container">
          {(conversations.length > 0 ? conversations : sampleMessages).map((message) => (
            <motion.div
              key={message.id}
              className={`message ${message.role}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="message-avatar">
                {message.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
              </div>
              <div className="message-content">
                <p>{message.content}</p>
                <div className="message-actions">
                  <button><Copy size={14} /></button>
                  <button><ThumbsUp size={14} /></button>
                  <button><ThumbsDown size={14} /></button>
                  <span className="message-time">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
          
          {isProcessing && (
            <motion.div className="message assistant typing" initial={{ opacity: 0 }}>
              <div className="message-avatar"><Bot size={20} /></div>
              <div className="typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => setInput(action.prompt)}
              className="quick-action-btn"
            >
              <action.icon size={16} />
              {action.label}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="chat-input-container">
          <div className="chat-input-wrapper">
            <button className="input-btn attachment">
              <Image size={20} />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
              placeholder="Escribe tu mensaje o usa comandos de voz..."
              rows={1}
            />
            <button 
              className={`input-btn mic ${isRecording ? 'recording' : ''}`}
              onClick={() => setIsRecording(!isRecording)}
            >
              <Mic size={20} />
            </button>
            <button 
              className="input-btn send"
              onClick={handleSend}
              disabled={!input.trim()}
            >
              <Send size={20} />
            </button>
          </div>
          <p className="input-hint">
            La IA puede cometer errores. Verifica la información importante.
          </p>
        </div>
      </div>

      <style jsx>{`
        .ai-assistant {
          height: calc(100vh - 140px);
          display: flex;
          flex-direction: column;
          max-width: 900px;
          margin: 0 auto;
        }

        .chat-container {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: var(--color-bg-card);
          border-radius: var(--radius-2xl);
          border: 1px solid var(--color-border-primary);
          overflow: hidden;
        }

        .chat-header {
          padding: var(--spacing-lg);
          border-bottom: 1px solid var(--color-border-secondary);
          background: var(--color-bg-glass);
        }

        .header-content {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .ai-avatar {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-lg);
          background: var(--color-accent-gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .chat-header h1 {
          font-size: 1.25rem;
        }

        .status {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: var(--radius-full);
          background: var(--color-success);
          animation: pulse 2s infinite;
        }

        .messages-container {
          flex: 1;
          overflow-y: auto;
          padding: var(--spacing-lg);
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .message {
          display: flex;
          gap: var(--spacing-md);
          max-width: 80%;
        }

        .message.user {
          align-self: flex-end;
          flex-direction: row-reverse;
        }

        .message-avatar {
          width: 36px;
          height: 36px;
          border-radius: var(--radius-lg);
          background: var(--color-bg-tertiary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-secondary);
          flex-shrink: 0;
        }

        .message.assistant .message-avatar {
          background: var(--color-accent-gradient);
          color: white;
        }

        .message-content {
          background: var(--color-bg-tertiary);
          padding: var(--spacing-md);
          border-radius: var(--radius-xl);
          border-top-left-radius: var(--radius-sm);
        }

        .message.user .message-content {
          background: var(--color-accent-primary);
          color: white;
          border-top-left-radius: var(--radius-xl);
          border-top-right-radius: var(--radius-sm);
        }

        .message-content p {
          line-height: 1.6;
          margin-bottom: var(--spacing-sm);
        }

        .message-actions {
          display: flex;
          gap: var(--spacing-sm);
          align-items: center;
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .message-content:hover .message-actions {
          opacity: 1;
        }

        .message-actions button {
          padding: var(--spacing-xs);
          border-radius: var(--radius-sm);
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
        }

        .message-actions button:hover {
          background: var(--color-bg-glass);
          color: var(--color-text-primary);
        }

        .message-time {
          font-size: 0.75rem;
          color: var(--color-text-tertiary);
          margin-left: auto;
        }

        .typing-indicator {
          display: flex;
          gap: 4px;
          padding: var(--spacing-md);
        }

        .typing-indicator span {
          width: 8px;
          height: 8px;
          border-radius: var(--radius-full);
          background: var(--color-text-secondary);
          animation: bounce 1.4s infinite ease-in-out both;
        }

        .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
        .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }

        .quick-actions {
          display: flex;
          gap: var(--spacing-sm);
          padding: var(--spacing-md) var(--spacing-lg);
          border-top: 1px solid var(--color-border-secondary);
          overflow-x: auto;
        }

        .quick-action-btn {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-sm) var(--spacing-md);
          background: var(--color-bg-glass);
          border: 1px solid var(--color-border-primary);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          color: var(--color-text-secondary);
          white-space: nowrap;
          transition: all var(--transition-fast);
        }

        .quick-action-btn:hover {
          background: var(--color-accent-primary);
          color: white;
          border-color: var(--color-accent-primary);
        }

        .chat-input-container {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--color-border-secondary);
          background: var(--color-bg-glass);
        }

        .chat-input-wrapper {
          display: flex;
          align-items: flex-end;
          gap: var(--spacing-sm);
          background: var(--color-bg-tertiary);
          border: 1px solid var(--color-border-primary);
          border-radius: var(--radius-xl);
          padding: var(--spacing-sm);
        }

        .input-btn {
          padding: var(--spacing-sm);
          border-radius: var(--radius-lg);
          color: var(--color-text-secondary);
          transition: all var(--transition-fast);
        }

        .input-btn:hover {
          background: var(--color-bg-glass);
          color: var(--color-text-primary);
        }

        .input-btn.recording {
          color: var(--color-error);
          animation: pulse 1s infinite;
        }

        .input-btn.send {
          background: var(--color-accent-gradient);
          color: white;
        }

        .input-btn.send:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .chat-input-wrapper textarea {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--color-text-primary);
          resize: none;
          max-height: 150px;
          padding: var(--spacing-sm);
        }

        .input-hint {
          text-align: center;
          font-size: 0.75rem;
          color: var(--color-text-tertiary);
          margin-top: var(--spacing-sm);
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
}
