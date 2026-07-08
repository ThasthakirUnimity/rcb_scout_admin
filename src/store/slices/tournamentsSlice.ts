import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { tournamentsData } from "../../data/mockData";

export type Tournament = typeof tournamentsData[0];

interface TournamentsState {
  list: Tournament[];
}

const initialState: TournamentsState = {
  list: tournamentsData,
};

const tournamentsSlice = createSlice({
  name: "tournaments",
  initialState,
  reducers: {
    addTournament(state, action: PayloadAction<Tournament>) {
      state.list.unshift(action.payload);
    },
    updateTournament(state, action: PayloadAction<Tournament>) {
      const idx = state.list.findIndex(t => t.id === action.payload.id);
      if (idx !== -1) state.list[idx] = action.payload;
    },
    removeTournament(state, action: PayloadAction<string>) {
      state.list = state.list.filter(t => t.id !== action.payload);
    },
  },
});

export const { addTournament, updateTournament, removeTournament } = tournamentsSlice.actions;
export default tournamentsSlice.reducer;
