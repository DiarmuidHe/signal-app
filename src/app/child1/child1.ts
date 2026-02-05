import { Component } from '@angular/core';
import { Counter } from '../CounterService/counter';
import { inject } from '@angular/core';
@Component({
  selector: 'app-child1',
  imports: [],
  templateUrl: './child1.html',
  styleUrl: './child1.scss',
})
export class Child1 {
  private readonly counter = inject(Counter);

  // signal (readonly) returned by getCount()
  readonly count = this.counter.getCount();
}
