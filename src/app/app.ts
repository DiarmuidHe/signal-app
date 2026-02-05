import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Child1 } from "./child1/child1";
import { Child2 } from "./child2/child2";
import { Counter } from './CounterService/counter';
@Component({
  selector: 'app-root',
  imports: [ Child1, Child2],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('signal-app');
  private readonly counter = inject(Counter);
  readonly count = this.counter.getCount();
  increment(): void {
    this.counter.increment();
  }

  decrement(): void {
    this.counter.decrement();
  }
}
