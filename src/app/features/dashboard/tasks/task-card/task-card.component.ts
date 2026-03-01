import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { Task } from '../../../../shared/models/task.model';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { TaskPriorityEnum } from '../../../../shared/enums/task-priority.enum';

@Component({
  selector: 'app-task-card',
  imports: [MatIcon , CommonModule , MatMenuModule , MatButtonModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush

})
export class TaskCardComponent {

  @Input() task!: Task;

  definePriorityClass(priority: string){
    if(priority === TaskPriorityEnum.high){
      return 'high';
    }else if(priority === TaskPriorityEnum.medium){
      return 'medium';
    }else {
      return 'low';
    }
  }

  getDiffDaysTillDue(isOverdue: any , dueDate: string | Date): string {
    const today = new Date();
    const due = new Date(dueDate);
    
    if(isOverdue === true){      
      const diffTime = today.getTime() - due.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
      return `Overdue by ${diffDays} days` ;
    }
    else{
      const diffTime = due.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
      return `Due in ${diffDays} days`;
    }
  }

}
