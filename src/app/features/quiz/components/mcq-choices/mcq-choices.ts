import { Component, computed, input, linkedSignal, output } from '@angular/core';

import { Flag } from '../../../../core/models/flag.model';

interface ChoiceView {
  flag: Flag;
  selected: boolean;
  correct: boolean;
  incorrect: boolean;
}

@Component({
  selector: 'app-mcq-choices',
  imports: [],
  templateUrl: './mcq-choices.html',
  styleUrl: './mcq-choices.scss',
})
export class McqChoicesComponent {
  readonly choices = input.required<Flag[]>();
  readonly answer = input.required<Flag>();
  readonly answered = output<string>();

  private readonly answerKey = computed(() => this.answer().id);
  readonly selected = linkedSignal<number, Flag | null>({
    source: this.answerKey,
    computation: () => null,
  });

  readonly views = computed<ChoiceView[]>(() => {
    const picked = this.selected();
    const answerId = this.answer().id;
    const revealed = picked !== null;
    return this.choices().map((flag) => ({
      flag,
      selected: picked?.id === flag.id,
      correct: revealed && flag.id === answerId,
      incorrect: picked?.id === flag.id && flag.id !== answerId,
    }));
  });

  pick(choice: Flag): void {
    if (this.selected()) return;
    this.selected.set(choice);
    this.answered.emit(choice.country);
  }
}
