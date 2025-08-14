import { Component, Input } from '@angular/core';
import { WeatherService } from '../services/weather.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weather-display',
  imports: [CommonModule, FormsModule],
  templateUrl: './weather-display.component.html',
  styleUrl: './weather-display.component.css'
})
export class WeatherDisplayComponent {
	city: string = '';
	weatherData: any;
	
	constructor(private weatherService: WeatherService){}
	
	getWeather() {
		if(!this.city.trim()) return;
		
		this.weatherService.getCurrentWeather(this.city).subscribe({
			next: data => this.weatherData = data,
			error: err => {
				console.error(err);
				alert('Could not fetch weather data');
			}
		});
	}
}
