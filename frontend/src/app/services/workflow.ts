import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, throwError } from 'rxjs';
import { Tasks } from '../models/site.models';


@Injectable({
  providedIn: 'root',
})
export class Workflow {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;
  takeTask(id: number){
    return this.http.patch<Tasks>(`${this.apiUrl}/tasks/${id}/take`,{});
  }
  finishTask(id: number){
    return this.http.patch<Tasks>(`${this.apiUrl}/tasks/${id}/finish`,{});
  }
  abandonTask(id: number){
    return this.http.patch<Tasks>(`${this.apiUrl}/tasks/${id}/abandon`,{});
  }
  acceptTask(id: number){
    return this.http.patch<Tasks>(`${this.apiUrl}/tasks/${id}/accept`,{});
  }
  declineTask(id: number){
    return this.http.patch<Tasks>(`${this.apiUrl}/tasks/${id}/decline`, {});
  }
}
