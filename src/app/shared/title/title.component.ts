import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  input,
} from '@angular/core';

@Component({
  selector: 'app-title',
  imports: [],
  template: ` <h1 class="text-3xl mb-5">{{ title() }}</h1>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitleComponent {
  title = input.required<string>();
  withShadow = input(false, { transform: booleanAttribute });
}
