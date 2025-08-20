import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FormField, FormTemplate, User } from '../Model/user.model';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  constructor() { }



  formData: FormTemplate[] = [
    {
      id: 1,
      name: 'form1',
      description: 'form1wwwwwwwwwwwwwwwwwwwwwwwwwwwwww sss sssssc ',
      fields : [
        {
          id: 0,
          type: 'text',
          name: 'fname',
          label: 'First Name',
          required: false
        },{
          id: 1,
          type: 'text',
          name: 'lname',
          label: 'Last Name',
          required: false
        }


      ]
    

    },
    {
      id: 2,
      name: 'form1',
      description: 'form1ssssssssssssssss cscscsc scscsca cacsc',
       

    },
     {
      id: 3,
      name: 'form1',
      description: 'form1wwwwwwwwww sss sssssc ',


    },
    {
      id: 4,
      name: 'form1',
      description: 'form1s cscscsc scscsca cacsc',
     

    },
    {
      id: 3,
      name: 'form1',
      description: 'form1wwwwwwwwwwwwwwwww sss sssssc ',
    

    },
    {
      id: 4,
      name: 'form1',
      description: 'form1s cscscsc scscsca cacsc',
    

    },
    {
      id: 3,
      name: 'form1',
      description: 'form1wwwwwwwwww sss sssssc ',


    },
    {
      id: 4,
      name: 'form1',
      description: 'form1s cscscsc scscsca cacsc',
      

    }
  ]


  // Mock users
  private mockUsers: User[] = [
    { id: '1', username: 'admin', role: 'admin' },
    { id: '2', username: 'user', role: 'user' }
  ];

  login(username: string): Observable<User> {
    return new Observable(observer => {
      const user = this.mockUsers.find(u => u.username === username);
      if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));

        observer.next(user);
      } else {
        observer.error('User not found');
      }
      observer.complete();
    });
  }

  isAdmin(username: string) : Observable<boolean>{
    return new Observable(observe => {
      this.mockUsers.forEach(res => {
        if (res.username == username && res.role == "admin") {
          observe.next(true);
          observe.complete();
        } else {
          observe.next(false)
             observe.complete();
        }
      })

    }) 
  }


  getFormList(): Observable<FormTemplate[]>{
    return of(this.formData)
  }

}
