import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { DataService } from '../Service/data.service';
import { json } from 'stream/consumers';

@Injectable({
  providedIn: 'root'
})
export class AccessGuard implements CanActivate {
constructor(private service: DataService){

}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
      let user = localStorage.getItem('currentUser') ?? ""; 
      let userObj = JSON.parse(user)
      
      // this.service.isAdmin(userObj.username).subscribe(res =>{
      //   if(res == true){
      //     return true
      //   }
      // })
    return false;
  }
  
}
