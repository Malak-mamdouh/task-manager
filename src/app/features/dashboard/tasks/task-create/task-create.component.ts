import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import {  MatDialogActions, MatDialogClose, MatDialogContent } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-task-create',
  imports: [ReactiveFormsModule , MatDialogContent , MatDialogActions , 
    MatDialogClose , MatButtonModule , MatFormFieldModule ,  MatFormField , MatLabel ,MatInputModule,MatSelectModule],
  templateUrl: './task-create.component.html',
  styleUrl: './task-create.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush

})
export class TaskCreateComponent {
  
}

