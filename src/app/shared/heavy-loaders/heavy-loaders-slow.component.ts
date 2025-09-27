import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-heavy-loaders-slow',
  imports: [NgClass],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
  <section [ngClass]="['w-full h-[600px]', cssClass()]">
    Heavy Loader Slow
  </section>
  `
})
export class HeavyLoadersSlowComponent {

  cssClass = input.required<string>();

  constructor() {
    const start = Date.now();
    while(Date.now() - start < 3000) {

    }

    console.log('cargado');
  }

 }
