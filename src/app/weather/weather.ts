import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WeatherService } from '../services/weather';
import { Weather } from '../models/weather';

@Component({
  selector: 'app-weather',
  standalone: true,
  imports: [
    CommonModule,   // ✅ for *ngIf
    FormsModule     // ✅ for ngModel
  ],
  templateUrl: './weather.html',
  styleUrls: ['./weather.css']
})
export class WeatherComponent {

  city: string = '';
  weather: Weather | null = null;
  loading = false;
  error = '';
  isBrowser: boolean;

  constructor(
    private weatherService: WeatherService,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  fetchWeather() {
    if (!this.city || !this.isBrowser) return;

    this.loading = true;
    this.error = '';
    this.weather = null;

    this.weatherService.getWeather(this.city).subscribe({
      next: data => {
        this.weather = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to fetch weather';
        this.loading = false;
      }
    });
  }
}
