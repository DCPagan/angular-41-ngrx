import { createReducer } from '@ngrx/store';

const initialState: bigint = 0n;

// export const counterReducer = createReducer(initialState);

export function counterReducer(state: bigint = initialState) {
  return state;
}