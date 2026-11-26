import { inject, Injectable } from '@angular/core';
import { IPayloadUser } from './auth.model';
import { HttpClient } from '@angular/common/http';
import { APIs } from '../../enviroment';
import { IUser } from '../cache-service/cache.model';
import { map, tap } from 'rxjs';
import { CacheService } from '../cache-service/cache.service';

@Injectable()
export class AuthService {
    private readonly httpClient = inject(HttpClient);
    private readonly cacheService = inject(CacheService);

    public creatUserHttp(payload: IPayloadUser) {
        return this.httpClient.post<IUser>(APIs.USER, payload);
    }

    public getUserHttp(email: string) {
        return this.httpClient
            .get<IUser[]>(APIs.USER)
            .pipe(map((user) => user.find((userItem) => userItem.email === email)));
    }

    public logout() {
        this.cacheService.removeUser();
    }

    public addMovie(id: string) {
        const user: IUser = this.cacheService.getUser();

        const newListMovies = [...user.listMovies, id];

        return this.httpClient
            .patch<IUser>(`${APIs.USER}/${user.id}`, {
                listMovies: newListMovies,
            })
            .pipe(tap((user) => this.cacheService.saveUser(user)));
    }

    public removeMovie(id: string) {
        const user: IUser = this.cacheService.getUser();

        const newListMovies = user.listMovies.filter((movie) => movie !== id);

        return this.httpClient
            .patch<IUser>(`${APIs.USER}/${user.id}`, {
                listMovies: newListMovies,
            })
            .pipe(tap((user) => this.cacheService.saveUser(user)));
    }
}
