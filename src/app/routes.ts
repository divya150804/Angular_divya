import { Routes } from '@angular/router';
import { CustListComponent } from './components/cust-list/cust-list';
import { CustFormComponent } from './components/cust-form/cust-form';

export const routes: Routes = [
  { path: '', redirectTo: 'feedbacks', pathMatch: 'full' },
  { path: 'feedbacks', component: CustListComponent },
  { path: 'feedbacks/new', component: CustFormComponent },
  { path: 'feedbacks/edit/:id', component: CustFormComponent }
];