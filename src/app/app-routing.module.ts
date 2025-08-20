import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponentComponent } from './Components/login-component/login-component.component';
import { FormListDashboardComponent } from './Components/form-list-dashboard/form-list-dashboard.component';
import { FormTemplateComponent } from './Components/form-template/form-template.component';
import { CreateFormComponent } from './Components/create-form/create-form.component';
import { AccessGuard } from './Guards/access.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponentComponent },
  { path: 'forms', component: FormListDashboardComponent },
  {path: 'formTemplate/:id', component: FormTemplateComponent},
  {path:'createForm', component : CreateFormComponent, canActivate : []},
  // { path: 'builder', component: FormBuilderComponent, canActivate: [AuthGuard, AdminGuard] },
  // { path: 'builder/:id', component: FormBuilderComponent, canActivate: [AuthGuard, AdminGuard] },
  // { path: 'preview/:id', component: FormPreviewComponent, canActivate: [AuthGuard] },
  // { path: 'fill/:id', component: FormFillComponent, canActivate: [AuthGuard] },
  // { path: 'submissions', component: FormSubmissionsComponent, canActivate: [AuthGuard, AdminGuard] },
  { path: '**', redirectTo: '/forms' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
