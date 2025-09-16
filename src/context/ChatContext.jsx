import { createContext, useContext, useReducer, useEffect } from "react";
import { chatAPI } from "../services/api";

const ChatContext = createContext();

const initialState = {
  messages: [],
  loading: false,
  error: null,
  sessionStats: null,
};

const chatReducer = (state, action) => {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };

    case "SET_MESSAGES":
      return { ...state, messages: action.payload };

    case "ADD_MESSAGE":
      return {
        ...state,
        messages: [...state.messages, action.payload],
      };

    case "UPDATE_LAST_MESSAGE":
      const updatedMessages = [...state.messages];
      if (updatedMessages.length > 0) {
        updatedMessages[updatedMessages.length - 1] = {
          ...updatedMessages[updatedMessages.length - 1],
          ...action.payload,
        };
      }
      return { ...state, messages: updatedMessages };

    case "CLEAR_MESSAGES":
      return { ...state, messages: [], error: null };

    case "SET_SESSION_STATS":
      return { ...state, sessionStats: action.payload };

    default:
      return state;
  }
};

export const ChatProvider = ({ children, sessionId }) => {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  // Load session history on mount
  useEffect(() => {
    if (sessionId) {
      loadSessionHistory();
      loadSessionStats();
    }
  }, [sessionId]);

  const loadSessionHistory = async () => {
    try {
      dispatch({ type: "SET_LOADING", payload: true });
      const response = await chatAPI.getSessionHistory(sessionId);
      dispatch({ type: "SET_MESSAGES", payload: response.data.messages });
    } catch (error) {
      console.error("Error loading session history:", error);
      dispatch({ type: "SET_ERROR", payload: "Failed to load chat history" });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const loadSessionStats = async () => {
    try {
      const response = await chatAPI.getSessionStats(sessionId);
      dispatch({ type: "SET_SESSION_STATS", payload: response.data });
    } catch (error) {
      console.error("Error loading session stats:", error);
    }
  };

  const sendMessage = async (message) => {
    try {
      dispatch({ type: "SET_ERROR", payload: null });

      // Add user message immediately
      const userMessage = {
        id: Date.now().toString(),
        role: "user",
        content: message,
        timestamp: new Date().toISOString(),
      };
      dispatch({ type: "ADD_MESSAGE", payload: userMessage });

      // Add placeholder for assistant response
      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "",
        timestamp: new Date().toISOString(),
        loading: true,
      };
      dispatch({ type: "ADD_MESSAGE", payload: assistantMessage });

      // Send message to API
      const response = await chatAPI.sendMessage(sessionId, message);

      // Update assistant message with response
      dispatch({
        type: "UPDATE_LAST_MESSAGE",
        payload: {
          content: response.data.response,
          sources: response.data.sources,
          loading: false,
        },
      });

      // Update session stats
      loadSessionStats();
    } catch (error) {
      console.error("Error sending message:", error);
      dispatch({ type: "SET_ERROR", payload: "Failed to send message" });

      // Update last message to show error
      dispatch({
        type: "UPDATE_LAST_MESSAGE",
        payload: {
          content: "Sorry, I encountered an error. Please try again.",
          loading: false,
          error: true,
        },
      });
    }
  };

  const clearSession = async () => {
    try {
      await chatAPI.clearSession(sessionId);
      dispatch({ type: "CLEAR_MESSAGES" });
      dispatch({ type: "SET_SESSION_STATS", payload: null });
    } catch (error) {
      console.error("Error clearing session:", error);
      dispatch({ type: "SET_ERROR", payload: "Failed to clear session" });
    }
  };

  const value = {
    ...state,
    sendMessage,
    clearSession,
    loadSessionHistory,
    loadSessionStats,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};
