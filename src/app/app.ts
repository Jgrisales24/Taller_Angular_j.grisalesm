import { Component } from '@angular/core';
import { SeriesListComponent } from './series/series-list/series-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SeriesListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'taller-angular-series';
}