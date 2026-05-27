import { Component, computed, input, linkedSignal, output } from '@angular/core';

import { isAnswerCorrect } from '../../quiz.utils';

@Component({
  selector: 'app-text-answer',
  imports: [],
  templateUrl: './text-answer.html',
  styleUrl: './text-answer.scss',
})
export class TextAnswerComponent {
  readonly questionKey = input.required<number>();
  readonly expected = input.required<string>();
  readonly answered = output<string>();

  readonly value = linkedSignal<number, string>({
    source: this.questionKey,
    computation: () => '',
  });
  readonly submitted = linkedSignal<number, boolean>({
    source: this.questionKey,
    computation: () => false,
  });
  readonly correct = computed(() => isAnswerCorrect(this.value(), this.expected()));

  update(v: string): void {
    if (!this.submitted()) this.value.set(v);
  }

  submit(): void {
    if (this.submitted()) return;
    const given = this.value().trim();
    if (!given) return;
    this.submitted.set(true);
    this.answered.emit(given);
  }
}
