import { Action, createAction, props } from '@ngrx/store';

export const INIT = '[counter] init';
export const SET = '[counter] set';
export const INCREMENT = '[counter] increment';
export const DECREMENT = '[counter] decrement';

export const init = createAction(INIT);
export const set = createAction(SET, props<{ value: bigint }>());
export const increment = createAction(INCREMENT, props<{ value: bigint }>());
export const decrement = createAction(DECREMENT, props<{ value: bigint }>());

// export class IncrementAction implements Action {
//   readonly type = INCREMENT;

//   constructor(public value: bigint) {}
// }

// export type CounterAction = IncrementAction;