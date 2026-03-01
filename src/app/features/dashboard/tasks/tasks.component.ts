import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { TaskTabsComponent } from './task-tabs/task-tabs.component';
import { TaskColumnComponent } from './task-column/task-column.component';
import { TaskService } from '../../../core/services/task/task.service';
import { Task } from '../../../shared/models/task.model';
import { TaskStatusEnum } from '../../../shared/enums/task-status.enum';

type FilterType = 'All' | 'To Do' | 'In Progress' | 'Done';

@Component({
  selector: 'app-tasks',
  imports: [ MatMenuModule , MatButtonModule , CommonModule , TaskTabsComponent , TaskColumnComponent],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TasksComponent {
 constructor(private taskService: TaskService){}

  tasks = signal<Task[]>([]);
  filteredValue: FilterType = 'All';

  todoTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatusEnum.todo)
  );

  inProgressTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatusEnum.inProgress)
  );

  doneTasks = computed(() =>
    this.tasks().filter(task => task.status === TaskStatusEnum.done)
  );

  ngOnInit(): void {
    this.taskService.getTaskList().subscribe((list) => {
      this.tasks.set(list.tasks);

    })
  }

  onFilter($event: any){
    this.filteredValue = $event;

  }
 
}
