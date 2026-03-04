import { Action, createAction, props } from '@ngrx/store';

export const INCREMENT = '[counter] increment';
export const DECREMENT = '[counter] decrement';

export const increment = createAction(INCREMENT, props<{ value: bigint }>());
export const decrement = createAction(DECREMENT, props<{ value: bigint }>());

// export class IncrementAction implements Action {
//   readonly type = INCREMENT;

//   constructor(public value: bigint) {}
// }

// export type CounterAction = IncrementAction;