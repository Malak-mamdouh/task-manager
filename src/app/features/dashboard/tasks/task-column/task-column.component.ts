import { ChangeDetectionStrategy, Component, Input, input, signal } from '@angular/core';
import { Task } from '../../../../shared/models/task.model';
import { TaskCardComponent } from '../task-card/task-card.component';

@Component({
  selector: 'app-task-column',
  imports: [TaskCardComponent],
  templateUrl: './task-column.component.html',
  styleUrl: './task-column.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class TaskColumnComponent {


  @Input() column_title!: string;
  tasks = input<Task[]>([]);
}
