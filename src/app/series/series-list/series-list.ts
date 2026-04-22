import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Serie } from '../serie';
import { SeriesService } from '../series.service';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [],
  templateUrl: './series-list.html',
  styleUrl: './series-list.css'
})
export class SeriesListComponent implements OnInit {
  series: Serie[] = [];
  averageSeasons: number = 0;
  selectedSerie!: Serie;

  constructor(
  private seriesService: SeriesService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
  this.seriesService.getSeries().subscribe((data) => {
    this.series = data;
    this.calculateAverage();
    this.selectedSerie = this.series[0];
    this.cdr.detectChanges();
  });
}

  calculateAverage(): void {
  let totalSeasons = 0;

  for (let i = 0; i < this.series.length; i++) {
    totalSeasons += this.series[i].seasons;
  }

  this.averageSeasons = totalSeasons / this.series.length;
  console.log('Promedio calculado:', this.averageSeasons);
}

selectSerie(serie: Serie): void {
  this.selectedSerie = serie;
}
}