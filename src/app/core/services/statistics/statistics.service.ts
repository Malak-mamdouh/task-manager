import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { StatisticsResponse } from '../../../shared/models/statistics-response.model';

@Injectable({
  providedIn: 'root'
})
export class StatisticsService {

  private http = inject(HttpClient);
  constructor() { }

  getStatisticsData(){
    return this.http.get<StatisticsResponse>('/assets/data/statistics.json');
  }

}
