import { createReducer, on } from '@ngrx/store';
import { decrement, increment, init, set } from './counter.actions';

// import {
//   INCREMENT, type CounterAction, type IncrementAction
// } from './counter.actions';

const initialState: bigint = 0n;

export const counterReducer = createReducer(
  initialState,
  on(increment,
    (state: bigint, action: { value: bigint }) => state + action.value),
  on(decrement,
    (state: bigint, action: { value: bigint }) => state - action.value),
  on(set,
    (_state: bigint, action: { value: bigint }) => action.value),
);

// export function counterReducer(
//   state: bigint = initialState, action: CounterAction | Action
// ) {
//   switch (action.type) {
//     case INCREMENT: {
//       return state + (action as IncrementAction).value
//     }
//     default: {
//       return state;
//     }
//   }
// }