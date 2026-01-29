import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';
import {NgForOf} from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink
  ],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  projects: string[] = [];

  constructor(private router: Router) {}

  createProject() {
    const id = 'project-' + (this.projects.length + 1);
    this.projects.push(id);
    this.router.navigate(['/project', id]);
  }
}
