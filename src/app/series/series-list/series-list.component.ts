import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SerieService } from '../serie.service';
import { Serie } from '../serie.model';

@Component({
  selector: 'app-series-list',   // 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.component.html'
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons = 0;

  constructor(private serieService: SerieService) {}

  ngOnInit(): void {
    this.serieService.getSeries().subscribe(data => {
      this.series = data;
      const total = data.reduce((acc, s) => acc + (s.seasons ?? 0), 0);
      this.averageSeasons = data.length ? +(total / data.length).toFixed(2) : 0;
    });
  }
}
