import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute } from '@angular/router';
import { FormField } from 'src/app/Model/user.model';
import { DialogComponent } from 'src/app/Shared/dialog/dialog.component';

@Component({
  selector: 'app-create-form',
  templateUrl: './create-form.component.html',
  styleUrls: ['./create-form.component.css']
})
export class CreateFormComponent implements OnInit {
  formConfig: any;
  formTemp!: FormGroup;
  fields: FormField[] | undefined

  constructor(private fb: FormBuilder,
      private route: ActivatedRoute,
    public dialog: MatDialog) { }

  ngOnInit(): void {
     this.formConfig = {
       id: new FormControl({value:Math.random()*100,disabled:true}),
      name: new FormControl(""),
      description: new FormControl("")
    }

        this.formTemp = this.fb.group(this.formConfig)
  }

  AddField(){
 
  }

  onSubmit(){

  }

   openDialog(value: string): void {
    let id = Math.random()*100;
    const dialogRef = this.dialog.open(DialogComponent, {
      width: '250px',
      data: {id: id ,name: "", label: "",required:true,type:"text"},
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('The dialog was closed');
       this.fields = result;
    this.formConfig[result.name]= new FormControl ('',result.required? Validators.required : [])
    
    });
  }}


