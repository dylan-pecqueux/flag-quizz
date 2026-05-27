import { Component, OnInit, inject, signal } from '@angular/core';

import { FlagsApiService } from '../../core/services/flags-api.service';
import { Flag } from '../../core/models/flag.model';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class GalleryComponent implements OnInit {
  private readonly api = inject(FlagsApiService);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly flags = signal<Flag[]>([]);

  ngOnInit(): void {
    this.api.list().subscribe({
      next: (flags) => {
        this.flags.set([...flags].sort((a, b) => a.country.localeCompare(b.country, 'fr')));
        this.loading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.error.set('Impossible de charger les drapeaux.');
        this.loading.set(false);
      },
    });
  }
}
