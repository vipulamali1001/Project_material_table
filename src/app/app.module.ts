import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {AfterViewInit, Component, ViewChild} from '@angular/core';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table'
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { LoginComponentComponent } from './Components/login-component/login-component.component';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { FormListDashboardComponent } from './Components/form-list-dashboard/form-list-dashboard.component';
import { FormTemplateComponent } from './Components/form-template/form-template.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { CreateFormComponent } from './Components/create-form/create-form.component';
import {MatDialogModule} from '@angular/material/dialog';
import { DialogComponent } from './Shared/dialog/dialog.component'
import { MatInputModule } from '@angular/material/input';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponentComponent,
    FormListDashboardComponent,
    FormTemplateComponent,
    CreateFormComponent,
    DialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatTableModule, MatPaginatorModule,
    MatFormFieldModule,
    MatSelectModule ,
     BrowserModule,
    BrowserAnimationsModule,
    MatCardModule,
    MatIconModule,
    ReactiveFormsModule,
     ReactiveFormsModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
    FormsModule,
    FormsModule,
    MatFormFieldModule,
   
    MatDialogModule
 
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
