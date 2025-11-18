import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private authService = inject(AuthService);
  // Fix: Explicitly typed the `router` property to resolve a type inference issue.
  private router: Router = inject(Router);

  login() {
    this.authService.login();
    this.router.navigate(['/kvart']);
  }
}