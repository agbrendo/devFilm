import { Component, inject, signal } from '@angular/core';
import { CacheService } from '../../services/cache-service/cache.service';

@Component({
  imports: [],
  selector: 'app-my-list',
  styleUrl: './my-list.scss',
  templateUrl: './my-list.html',
})
export class MyList {
  private readonly cacheService = inject(CacheService);

  protected readonly moviesList = signal<string[]>(this.cacheService.getUser().listMovies);
}
