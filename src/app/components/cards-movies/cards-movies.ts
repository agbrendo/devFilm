import { Component, inject, input } from '@angular/core';
import { IMovie } from '../../services/movies-service/movies-service.model';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-cards-movies',
  styleUrl: './cards-movies.scss',
  templateUrl: './cards-movies.html',
})
export class CardsMovies {
  public readonly movies = input.required<IMovie[]>();
  public readonly genre = input.required<string>();
  public readonly isFiltered = input<boolean>();

  private readonly router = inject(Router);

  public detaiils(id: string) {
    this.router.navigateByUrl(`/${id}`);
  }
}
