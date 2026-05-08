import { Component, inject, Signal } from '@angular/core';
import { BaseDetail } from '../../../base-detail';
import { Tasks } from '../../models/site.models';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { Workflow } from '../../services/workflow';
import { take } from 'rxjs';
import { TaskStatusPipe } from '../../shared/pipes/task-status-pipe';

@Component({
  selector: 'app-tasks-details',
  imports: [DatePipe, RouterLink, TaskStatusPipe],
  templateUrl: './tasks-details.html',
  styleUrl: './tasks-details.scss',
})
export class TasksDetails extends BaseDetail<Tasks>{
  workflow = inject(Workflow);
  detailData = this.dataService.TasksDataDetail;
  listData = this.dataService.TasksDataList;
  backRoute = '/tasks';
  takeTask(id: number): void{
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    this.workflow.takeTask(id).subscribe({
      next:() => {
        this.route.paramMap.pipe(take(1)).subscribe(params => {
          const id = params.get('id');
          if (id) this.loadDetail(id);
        });
      },
      error:(err) => {
        this.errorStatus.set(true);
        this.errorMessage.set(err?.error?.message || 'Une erreur est survenue.');
      }
    })
  }
  finishTask(id: number): void{
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    this.workflow.finishTask(id).subscribe({
      next:() => {
        this.route.paramMap.pipe(take(1)).subscribe(params =>{
          const id = params.get('id');
          if (id) this.loadDetail(id);
        });
      },
      error:(err) => {
        this.errorStatus.set(true);
        this.errorMessage.set(err?.error?.message || 'Une erreur est survenue.');
      }
    })
  }
  abandonTask(id: number): void{
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    this.workflow.abandonTask(id).subscribe({
      next:() =>{
        this.route.paramMap.pipe((take(1))).subscribe(params =>{
          const id = params.get('id');
          if (id) this.loadDetail(id);
        });
      },
      error:(err) => {
        this.errorStatus.set(true);
        this.errorMessage.set(err?.error?.message || 'Une erreur est survenue.');
      }
    })
  }
  acceptTask(id: number): void{
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    this.workflow.acceptTask(id).subscribe({
      next:()=>{
        this.route.paramMap.pipe(take(1)).subscribe(params =>{
          const id = params.get('id');
          if (id) this.loadDetail(id);
        });
      },
      error:(err) => {
        this.errorStatus.set(true);
        this.errorMessage.set(err?.error?.message || 'Une erreur est survenue.');
      }
    })
  }
  declineTask(id: number): void{
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    this.workflow.declineTask(id).subscribe({
      next:()=>{
        this.route.paramMap.pipe(take(1)).subscribe(params =>{
          const id = params.get('id');
          if (id) this.loadDetail(id);
        });
      },
      error:(err) => {
        this.errorStatus.set(true);
        this.errorMessage.set(err?.error?.message || 'Une erreur est survenue.');
      }
    })
  }
  loadDetail(id: string): void {
    this.dataService.loadTasksDataDetails(id);
  }
  loadList(): void {
    this.dataService.loadTasksData();
  }
}
