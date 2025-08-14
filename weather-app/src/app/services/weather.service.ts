import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {
  private apiKey = 'b74a44d199cc4caf9c7211747250908';
  private baseUrl = 'http://api.weatherapi.com/v1/current.json'
  
  constructor(private http: HttpClient){}
  
  getCurrentWeather(city: string): Observable<any> {
	  return this.http.get<any>(`${this.baseUrl}?key=${this.apiKey}&q=${city}`);
  }
}
