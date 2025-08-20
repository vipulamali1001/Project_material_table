import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormTemplate } from 'src/app/Model/user.model';
import { DataService } from 'src/app/Service/data.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-form-list-dashboard',
  templateUrl: './form-list-dashboard.component.html',
  styleUrls: ['./form-list-dashboard.component.css']
})
export class FormListDashboardComponent implements OnInit {
  formList: FormTemplate[] = []
  constructor(
    private service: DataService,
    private route: Router
  ) { }

  ngOnInit(): void {
    this.service.getFormList().subscribe(res => {
      this.formList = res;
    })
  }

  onselectCard(id: number) {

    for (let form of this.formList) {
      if (form.id == id) {
        this.route.navigate(['formTemplate', id], {
          queryParams: {
            formData: JSON.stringify(form)
          }
        })
      }
    }
  }

  logout() : void{
    this.route.navigate(['/login'])
  }

  onCreateNewForm(): void{
  this.route.navigate(['/createForm'])
  }

}
