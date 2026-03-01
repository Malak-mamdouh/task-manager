import { ChangeDetectionStrategy, Component, inject, OnInit, signal, Signal } from '@angular/core';
import { StatisticsService } from '../../../core/services/statistics/statistics.service';
import { Statistic } from '../../../shared/models/statistic.model';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-statistics-card',
  imports: [NgStyle],
  templateUrl: './statistics-card.component.html',
  styleUrl: './statistics-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class StatisticsCardComponent implements OnInit{

  private statisticService = inject(StatisticsService);
  statistics_data = signal<Statistic[]>([])

  ngOnInit(): void {
    this.statisticService.getStatisticsData().subscribe((list) => {
      this.statistics_data.set(list.statistics);      
    })
  }
}
