import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { matchesData } from "../../data/mockData";

export type Match = typeof matchesData[0];

interface MatchesState {
  list: Match[];
}

const initialState: MatchesState = {
  list: matchesData,
};

const matchesSlice = createSlice({
  name: "matches",
  initialState,
  reducers: {
    addMatch(state, action: PayloadAction<Match>) {
      state.list.unshift(action.payload);
    },
    updateMatch(state, action: PayloadAction<Match>) {
      const idx = state.list.findIndex(m => m.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    removeMatch(state, action: PayloadAction<string>) {
      state.list = state.list.filter(m => m.id !== action.payload);
    },
  },
});

export const { addMatch, updateMatch, removeMatch } = matchesSlice.actions;
export default matchesSlice.reducer;
