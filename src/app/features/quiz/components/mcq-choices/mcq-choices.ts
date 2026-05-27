import { Component, input, linkedSignal, output } from '@angular/core';

import { Flag } from '../../../../core/models/flag.model';

@Component({
  selector: 'app-mcq-choices',
  imports: [],
  templateUrl: './mcq-choices.html',
  styleUrl: './mcq-choices.scss',
})
export class McqChoicesComponent {
  readonly choices = input.required<Flag[]>();
  readonly answer = input.required<Flag>();
  readonly answered = output<{ given: string; correct: boolean }>();

  readonly selected = linkedSignal<Flag, Flag | null>({
    source: this.answer,
    computation: () => null,
  });

  isSelected(choice: Flag): boolean {
    return this.selected()?.id === choice.id;
  }

  isCorrect(choice: Flag): boolean {
    return choice.id === this.answer().id;
  }

  pick(choice: Flag): void {
    if (this.selected()) return;
    this.selected.set(choice);
    this.answered.emit({ given: choice.country, correct: choice.id === this.answer().id });
  }
}
