import { JsonPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { TitleComponent } from '@shared/title/title.component';

@Component({
  selector: 'app-change-detection',
  imports: [TitleComponent, JsonPipe],
  template: `<app-title [title]="currentFramework()" />

    <pre>{{ frameworkasSignal() | json }}</pre>
    <pre>{{ frameworkAsProperty | json }}</pre> `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ChangeDetectionComponent {
  public currentFramework = computed(
    () => `Change detection - ${this.frameworkasSignal().name}`,
  );

  public frameworkasSignal = signal({
    name: 'Angular',
    releaseDate: 2016,
  });

  public frameworkAsProperty = {
    name: 'Angular',
    releaseDate: 2016,
  };

  constructor() {
    setTimeout(() => {
      // this.frameworkAsProperty.name = 'React';
      // this.frameworkasSignal.update(value => ({
      //   ...value,
      //   name: 'React',
      // }));

      this.frameworkasSignal.update((value) => {
        value.name = 'React';

        return { ...value };
      });

      console.log('hecho');
    }, 3000);
  }
}
