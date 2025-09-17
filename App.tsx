import { useState, useEffect } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { ChatScreen } from './components/ChatScreen';
import { PDFViewer } from './components/PDFViewer';

type AppScreen = 'login' | 'chat' | 'pdf';

export interface ChatSession {
  id: string;
  title: string;
  messages: any[];
  createdAt: Date;
  updatedAt: Date;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('login');
  const [currentDocument, setCurrentDocument] = useState<string>('');
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);

  useEffect(() => {
    // Load chat sessions from localStorage on app start
    try {
      const savedSessions = localStorage.getItem('chatSessions');
      if (savedSessions) {
        const sessions = JSON.parse(savedSessions).map((session: any) => ({
          ...session,
          createdAt: new Date(session.createdAt),
          updatedAt: new Date(session.updatedAt),
          messages: session.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          }))
        }));
        setChatSessions(sessions);
      }
    } catch (error) {
      console.error('Error loading chat sessions:', error);
      // Clear corrupted data
      localStorage.removeItem('chatSessions');
    }
  }, []);

  const saveChatSessions = (sessions: ChatSession[]) => {
    try {
      setChatSessions(sessions);
      localStorage.setItem('chatSessions', JSON.stringify(sessions));
    } catch (error) {
      console.error('Error saving chat sessions:', error);
    }
  };

  const createNewSession = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: 'Nova Conversa',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const updatedSessions = [newSession, ...chatSessions];
    saveChatSessions(updatedSessions);
    setCurrentSessionId(newSession.id);
    return newSession.id;
  };

  const updateSession = (sessionId: string, messages: any[], title?: string) => {
    const updatedSessions = chatSessions.map(session => {
      if (session.id === sessionId) {
        // Ensure all message timestamps are Date objects
        const processedMessages = messages.map(msg => ({
          ...msg,
          timestamp: msg.timestamp instanceof Date ? msg.timestamp : new Date(msg.timestamp)
        }));
        
        return {
          ...session,
          messages: processedMessages,
          title: title || session.title,
          updatedAt: new Date()
        };
      }
      return session;
    });
    saveChatSessions(updatedSessions);
  };

  const deleteSession = (sessionId: string) => {
    const updatedSessions = chatSessions.filter(session => session.id !== sessionId);
    saveChatSessions(updatedSessions);
    
    if (currentSessionId === sessionId) {
      // If deleting current session, create a new one
      const newSessionId = createNewSession();
      setCurrentSessionId(newSessionId);
    }
  };

  const loadSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
  };

  const getCurrentSession = (): ChatSession | undefined => {
    return chatSessions.find(session => session.id === currentSessionId);
  };

  const handleLogin = () => {
    setCurrentScreen('chat');
    // Create a new session when logging in if none exists
    if (!currentSessionId || !getCurrentSession()) {
      const newSessionId = createNewSession();
      setCurrentSessionId(newSessionId);
    }
  };

  const handleOpenPDF = (documentName: string) => {
    setCurrentDocument(documentName);
    setCurrentScreen('pdf');
  };

  const handleBackToChat = () => {
    setCurrentScreen('chat');
  };

  const handleLogout = () => {
    setCurrentScreen('login');
    setCurrentSessionId('');
    // Clear any potentially corrupted session data on logout
    localStorage.removeItem('chatSessions');
    setChatSessions([]);
  };

  switch (currentScreen) {
    case 'login':
      return <LoginScreen onLogin={handleLogin} />;
    
    case 'chat':
      return (
        <ChatScreen 
          onOpenPDF={handleOpenPDF}
          onLogout={handleLogout}
          currentSession={getCurrentSession()}
          chatSessions={chatSessions}
          onUpdateSession={updateSession}
          onCreateNewSession={createNewSession}
          onLoadSession={loadSession}
          onDeleteSession={deleteSession}
        />
      );
    
    case 'pdf':
      return (
        <PDFViewer 
          documentName={currentDocument}
          onBackToChat={handleBackToChat}
        />
      );
    
    default:
      return <LoginScreen onLogin={handleLogin} />;
  }
}