import { Component } from '@angular/core';
import {Router, RouterLink} from '@angular/router';

@Component({
  selector: 'app-homepage',
  imports: [
    RouterLink
  ],
  standalone: true,
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {

  constructor(private router: Router) {}

  createProject(): void {
    // Navigate to projects page to create a new project
    this.router.navigate(['/projects'], {
      queryParams: { action: 'create' }
    });
  }
}
