import { Component, inject, OnInit } from '@angular/core';
import { Data } from '../../services/data';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskStatusPipe } from '../../shared/pipes/task-status-pipe';

@Component({
  selector: 'app-tasks',
  imports: [DatePipe, RouterLink, TaskStatusPipe],
  templateUrl: './tasks.html',
  styleUrl: './tasks.scss',
})
export class Tasks implements OnInit {
  dataService = inject(Data);
  tasks = this.dataService.TasksDataList;
  errorStatus = this.dataService.errorStatus;
  errorMessage = this.dataService.errorMessage;
  ngOnInit(): void {
    this.dataService.loadTasksData();
  }
}
