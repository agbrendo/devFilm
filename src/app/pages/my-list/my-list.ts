import { Component, effect, inject, signal } from '@angular/core';
import { CacheService } from '../../services/cache-service/cache.service';
import { MoviesService } from '../../services/movies-service/movies-service';
import { IMovie } from '../../services/movies-service/movies-service.model';
import { CardsMovies } from '../../components/cards-movies/cards-movies';

@Component({
  imports: [CardsMovies],
  selector: 'app-my-list',
  styleUrl: './my-list.scss',
  templateUrl: './my-list.html',
})
export class MyList {
  private readonly cacheService = inject(CacheService);
  private readonly movieService = inject(MoviesService);

  protected readonly movies = signal<IMovie[]>([]);
  protected readonly moviesList = signal<string[]>(this.cacheService.getUser().listMovies);

  constructor() {
    effect(() => {
      const movies = this.movieService.getMoviesById(this.moviesList());
      this.movies.set(movies);
    });
  }
}
