import { Component,inject } from '@angular/core';
import { Counter } from '../CounterService/counter';
@Component({
  selector: 'app-child2',
  imports: [],
  templateUrl: './child2.html',
  styleUrl: './child2.scss',
})
export class Child2 {
    private readonly counter = inject(Counter);

  // computed signal exposed directly from the service
  readonly doubleCount = this.counter.doubleCount;
}
