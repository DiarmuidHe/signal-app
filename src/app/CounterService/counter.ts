import { Injectable,signal,computed } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Counter {
  private readonly count = signal(0);

  readonly doubleCount = computed(() => this.count() * 2);
  public increment() {
    this.count.update((c) => c + 1);
  }
  public decrement() {
    this.count.update((c) => (c > 0 ? c - 1 : 0));
  }

  getCount() {
    return this.count.asReadonly();
  }
}
