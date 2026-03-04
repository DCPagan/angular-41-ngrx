import { createSelector } from "@ngrx/store";

export const selectCount =
  (state: { counter: bigint }) => state.counter;
export const selectDoubleCount =
  createSelector(selectCount, (state: bigint) => 2n * state);