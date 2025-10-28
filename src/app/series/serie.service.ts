import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Serie } from './serie.model';

@Injectable({ providedIn: 'root' })
export class SerieService {
  private readonly apiUrl =
    'https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json';

  constructor(private http: HttpClient) {}

  getSeries(): Observable<Serie[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(rows =>
        rows.map(r => new Serie(
          r.id, r.name, r.channel, r.seasons, r.description, r.webpage, r.poster
        ))
      )
    );
  }
}
