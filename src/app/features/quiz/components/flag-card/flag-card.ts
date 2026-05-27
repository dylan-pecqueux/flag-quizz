import { Component, input } from '@angular/core';

import { Flag } from '../../../../core/models/flag.model';

@Component({
  selector: 'app-flag-card',
  imports: [],
  templateUrl: './flag-card.html',
  styleUrl: './flag-card.scss',
})
export class FlagCardComponent {
  readonly flag = input.required<Flag>();
}
