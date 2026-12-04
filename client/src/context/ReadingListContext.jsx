import { createContext, useContext, useEffect, useReducer } from 'react';

const STORAGE_KEY = 'readingList';

const ReadingListContext = createContext(null);

// Plain reducer: (currentState, action) => newState
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      // Don't add duplicates
      if (state.some((b) => b.id === action.payload.id)) return state;
      return [...state, action.payload];
    }
    case 'REMOVE_BOOK':
      return state.filter((b) => b.id !== action.payload);
    case 'CLEAR_LIST':
      return [];
    default:
      return state;
  }
}

// Read the persisted list once, safely
function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return []; // corrupt JSON or storage unavailable → start empty
  }
}

export function ReadingListProvider({ children }) {
  // Lazy initializer: the function runs once, so we don't hit localStorage
  // on every render.
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadInitialState,
  );

  // Persist on every change — this is the write side of localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList));
    } catch {
      // Quota exceeded or storage disabled — fail silently
    }
  }, [readingList]);

  const value = { readingList, dispatch };
  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
}

// Convenience hook — throws a helpful error if used outside the provider
export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) {
    throw new Error('useReadingList must be used inside <ReadingListProvider>');
  }
  return ctx;
}
