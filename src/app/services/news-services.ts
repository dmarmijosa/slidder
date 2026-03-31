import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { NewsResponse } from '../interfaces/news.interface';

@Injectable({
  providedIn: 'root',
})
export class NewsServices {
  private readonly httpClient = inject(HttpClient);

  getTopNewsLetters() {
    return this.httpClient
      .get<NewsResponse>(`${environment.base_url}top-headlines`, {
        params: {
          country: 'us',
          apiKey: environment.api_key,
        },
      })
      .pipe(map((resp: NewsResponse) => resp.articles));
  }
}
