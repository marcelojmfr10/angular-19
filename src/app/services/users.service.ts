import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import type {
  User,
  UserResponse,
  UsersResponse,
} from '@interfaces/req-respose';
import { delay, map } from 'rxjs';

interface State {
  users: User[];
  loading: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private http = inject(HttpClient);

  #state = signal<State>({
    loading: true,
    users: [],
  });

  public users = computed(() => this.#state().users);
  public loading = computed(() => this.#state().loading);

  constructor() {
    this.http
      .get<UsersResponse>(`https://reqres.in/api/users`, {
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      })
      .pipe(delay(1000))
      .subscribe((resp) => {
        this.#state.set({
          loading: false,
          users: resp.data,
        });
      });
  }

  getUserById(id: string) {
    return this.http
      .get<UserResponse>(`https://reqres.in/api/users/${id}`, {
        headers: {
          'x-api-key': 'reqres-free-v1',
        },
      })
      .pipe(
        delay(1000),
        map((resp) => resp.data),
      );
  }
}
