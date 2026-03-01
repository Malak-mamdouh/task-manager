import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Task } from '../../../shared/models/task.model';

type taskResponse = {meta: {totalCount: null, lastUpdated:''} , tasks: Task[]};
@Injectable({
  providedIn: 'root'
})

export class TaskService {

  private http = inject(HttpClient);
  constructor() { }
  getTaskList(): Observable<taskResponse>{
    return this.http.get<taskResponse>('/assets/data/tasks.json');
  }

}
