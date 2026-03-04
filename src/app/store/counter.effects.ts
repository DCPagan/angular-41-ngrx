import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { of, switchMap, tap, withLatestFrom } from 'rxjs';
import { decrement, increment, init, set } from './counter.actions';
import { selectCount } from './counter.selectors';

@Injectable()
export class CounterEffects {
  loadCount = createEffect(
    () => this.actions$.pipe(
      ofType(init),
      switchMap(() => {
        const storedCounter: string | null = localStorage.getItem('counter');
        let value: bigint;
        try {
          value = BigInt(storedCounter ?? 0n);
        } catch {
          value = 0n;
        }
        return of(set({ value }));
      })
    ));

  saveCount = createEffect(
    () => this.actions$.pipe(
      ofType(increment, decrement),
      withLatestFrom(this.store.select(selectCount)),
      tap(([action, counter]) => {
        console.log(action);
        localStorage.setItem('counter', counter.toString());
      })
    ), { dispatch: false });

  constructor(
    private actions$: Actions,
    private store: Store<{ counter: bigint }>
  ) {}
}