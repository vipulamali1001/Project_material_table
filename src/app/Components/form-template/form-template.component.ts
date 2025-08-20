import { JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { log } from 'console';
import { FormTemplate } from 'src/app/Model/user.model';

@Component({
  selector: 'app-form-template',
  templateUrl: './form-template.component.html',
  styleUrls: ['./form-template.component.css']
})
export class FormTemplateComponent implements OnInit {

  formTemp!: FormGroup;
  formData!: FormTemplate
  formConfig: any;
  isFormSubmitted: boolean = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute
  ) { }


  ngOnInit(): void {


    this.route.queryParams.subscribe(res => {

      if (res['formData']) {
        this.formData = JSON.parse(res['formData']);
      }
    })

    this.formConfig = {
       id: new FormControl({value:this.formData.id,disabled:true}),
      name: new FormControl({value:this.formData.name,disabled:true}),
      description: new FormControl({value:this.formData.description,disabled:true})
    }

    if(this.formData.fields){
      
this.formData?.fields?.forEach(element => {
      this.formConfig[element.name]= new FormControl ('',element.required? Validators.required : [])
      
    });

    }

    this.formTemp = this.fb.group(this.formConfig)

    

    console.log("formdata : ",this.formTemp)
  }




onSubmit(){
  this.isFormSubmitted = true;
  console.log("final : ",this.formTemp)
}


}
