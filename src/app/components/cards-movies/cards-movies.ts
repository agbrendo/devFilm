import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { IMovie } from '../../services/movies-service/movies-service.model';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth-service/auth.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CacheService } from '../../services/cache-service/cache.service';

@Component({
  imports: [MatIconModule],
  providers: [AuthService],
  selector: 'app-cards-movies',
  styleUrl: './cards-movies.scss',
  templateUrl: './cards-movies.html',
})
export class CardsMovies {
  public readonly movies = input.required<IMovie[]>();
  public readonly genre = input<string>();
  public readonly isFiltered = input<boolean>(false, {
    transform: booleanAttribute,
  });

  private readonly destroyRef = inject(DestroyRef);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cacheService = inject(CacheService);

  protected readonly movieList = signal<string[]>(this.cacheService.getUser().listMovies);
  protected readonly isLoading = signal<boolean>(false);

  protected detaiils(id: string) {
    this.router.navigateByUrl(`/${id}`);
  }

  protected favorite(id: string) {
    this.isLoading.set(true);

    const action = this.isActive(id)
      ? this.authService.removeMovie(id)
      : this.authService.addMovie(id);

    action.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (user) => this.movieList.set(user.listMovies),
      complete: () => this.isLoading.set(false),
    });
  }

  protected isActive(id: string) {
    return this.movieList().includes(id);
  }
}
