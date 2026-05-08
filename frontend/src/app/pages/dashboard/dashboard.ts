import { Component, inject } from '@angular/core';
import { Auth } from '../../services/auth';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, CommonModule, RouterOutlet],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  auth = inject(Auth);
  currentUser = this.auth.currentUsername;
  roleCurrentUser = this.auth.roleCurrentUser;
  logout(): void{
    this.auth.logout();
}
}