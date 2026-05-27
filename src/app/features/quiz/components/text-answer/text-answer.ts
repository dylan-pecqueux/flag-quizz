import { Component, input, linkedSignal, output } from '@angular/core';

import { isCorrect } from '../../quiz.utils';

@Component({
  selector: 'app-text-answer',
  imports: [],
  templateUrl: './text-answer.html',
  styleUrl: './text-answer.scss',
})
export class TextAnswerComponent {
  readonly expected = input.required<string>();
  readonly answered = output<{ given: string; correct: boolean }>();

  readonly value = linkedSignal<string, string>({
    source: this.expected,
    computation: () => '',
  });
  readonly submitted = linkedSignal<string, boolean>({
    source: this.expected,
    computation: () => false,
  });
  readonly correct = linkedSignal<string, boolean>({
    source: this.expected,
    computation: () => false,
  });

  update(v: string): void {
    if (!this.submitted()) this.value.set(v);
  }

  submit(): void {
    if (this.submitted()) return;
    const given = this.value();
    const ok = isCorrect(given, this.expected());
    this.submitted.set(true);
    this.correct.set(ok);
    this.answered.emit({ given, correct: ok });
  }
}
