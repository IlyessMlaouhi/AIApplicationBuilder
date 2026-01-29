  import { NgModule } from '@angular/core';
  import { RouterModule, Routes } from '@angular/router';
  import { Dashboard } from './pages/dashboard/dashboard';
  import { Project } from './pages/project/project';
  import { Homepage } from './pages/homepage/homepage';

 export const routes: Routes = [
   { path: '', component: Homepage },
   { path: 'dashboard', component: Dashboard },
   { path: 'project', component: Project }
  ];


