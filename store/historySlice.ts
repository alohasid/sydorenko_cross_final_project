import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type HistoryItem = {
  id: string;
  name: string;
  price: string;
  image: string;
  timestamp: string;
};

type HistoryState = {
  items: HistoryItem[];
};

const initialState: HistoryState = {
  items: [],
};

const historySlice = createSlice({
  name: 'history',
  initialState,
  reducers: {
    addToHistory: (state, action: PayloadAction<HistoryItem[]>) => {
      state.items.unshift(...action.payload.map(item => ({
        ...item,
        timestamp: new Date().toISOString(),
      })));
    },
    clearHistory: (state) => {
      state.items = [];
    },
  },
});

export const { addToHistory, clearHistory } = historySlice.actions;
export default historySlice.reducer;