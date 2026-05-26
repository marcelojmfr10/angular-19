import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-heavy-loaders-fast',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section [ngClass]="['w-full', cssClass()]">
      <ng-content />
    </section>
  `,
})
export class HeavyLoadersFastComponent {
  cssClass = input.required<string>();

  constructor() {
    console.log('heavy loader fast');
  }
}
