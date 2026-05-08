import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../environments/environment';
import { Tasks } from '../models/site.models';

@Injectable({
  providedIn: 'root',
})
export class Data {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  TasksDataList = signal<Tasks[]>([]);
  TasksDataDetail = signal<Tasks | null>(null);
  errorMessage = signal<string | null>(null);
  errorStatus = signal<boolean>(false);

  private fetchAndSetData<T>(url: string, target: WritableSignal<T | null>, initialValue: T | null, params?: Record<string, string>){
    this.errorStatus.set(false);
    this.errorMessage.set(null);
    target.set(initialValue);
    this.http.get<T>(`${this.apiUrl}/${url}/`, {params}).subscribe({
      next:(data) => {
        target.set(data);
      },
      error:(err) => {
        this.errorStatus.set(true);
        let message = 'Une erreur est survenue. Veuillez réessayer.';
        if (err?.error && typeof err.error.message === "string"){
          message = err.error.message;
        }
        console.log(err.error);
        this.errorMessage.set(message)
      }
    });
  }
  loadTasksData(): void{
    this.fetchAndSetData<Tasks[]>("tasks", this.TasksDataList, []);
  }
  loadTasksDataDetails(id: string): void{
    this.fetchAndSetData<Tasks>(`tasks/${id}`, this.TasksDataDetail, null);
  }
}
