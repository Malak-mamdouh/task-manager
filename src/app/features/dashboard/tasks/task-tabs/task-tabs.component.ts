import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, inject, Output, output, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TaskCreateComponent } from '../task-create/task-create.component';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIcon } from '@angular/material/icon';

type FilterType = 'All' | 'To Do' | 'In Progress' | 'Done';

@Component({
  selector: 'app-task-tabs',
imports: [ MatButtonModule , MatMenuModule , MatIcon],
  templateUrl: './task-tabs.component.html',
  styleUrl: './task-tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class TaskTabsComponent {

  activeFilter = signal<FilterType>('All');
  @Output() filterVal=  new EventEmitter<FilterType>();
  filters: FilterType[] = ['All', 'To Do', 'In Progress', 'Done'];
  dialog = inject(MatDialog);
  selectedPriority = signal('Priority');

  priorities = ['All', 'Low', 'Medium', 'High'];
  
  constructor(){}

  openDialog() {
    const dialogRef = this.dialog.open(TaskCreateComponent);
    dialogRef.afterClosed().subscribe(result => {
    });
  }
  
  setFilter(filter: FilterType): void {
    this.activeFilter.set(filter);
    this.filterVal.emit(filter);
  }
  
  selectPriority(value: string): void {
    this.selectedPriority.set(value);
  }
}
