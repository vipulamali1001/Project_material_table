import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService } from 'src/app/Service/data.service';

@Component({
  selector: 'app-login-component',
  templateUrl: './login-component.component.html',
  styleUrls: ['./login-component.component.css']
})
export class LoginComponentComponent implements OnInit {

  error = '';

  constructor(
    private authService: DataService,
    private router: Router
  ) {}
  ngOnInit(): void {

  }

  login(role: string): void {
    this.authService.login(role).subscribe({
      next: () => {
        this.router.navigate(['/forms']);
      },
      error: () => {
        this.error = 'Login failed. Please try again.';
      }
    });
  }

}
