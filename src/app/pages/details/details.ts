import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { IMovie } from '../../services/movies-service/movies-service.model';
import { MoviesService } from '../../services/movies-service/movies-service';
import { Banner } from '../../components/banner/banner';
import { Button } from '../../components/button/button/button';

@Component({
  imports: [Banner, Button],
  selector: 'app-details',
  styleUrl: './details.scss',
  templateUrl: './details.html',
})
export class Details {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly moviesService = inject(MoviesService);

  protected readonly movie = signal<IMovie | undefined>(undefined);

  protected readonly params = toSignal(this.route.paramMap);
  protected readonly id = computed(() => this.params()?.get('id'));

  constructor() {
    effect(() => {
      const id = this.id();

      if (!id) {
        this.back();
        return;
      }

      const movie = this.moviesService.getMovieById(id);

      if (!movie) {
        this.back();
        return;
      }

      this.movie.set(movie);
    });
  }

  protected back() {
    this.router.navigateByUrl('/');
  }
}
