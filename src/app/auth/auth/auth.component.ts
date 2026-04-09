import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Ilogin, Iregister } from 'src/app/shared/model/auth';
import { AuthService } from 'src/app/shared/service/auth.service';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit, OnDestroy {

  alreadyHasAccount : boolean = false
  @ViewChild('loginForm') loginForm !: NgForm
  @ViewChild('signUpForm') signUpForm !: NgForm

  private destroy$ = new Subject<void>()

  constructor(
    private _authService : AuthService,
    private _router : Router,
    private _snackBarService : SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onLogin(){
    if(this.loginForm.valid){
      let obj : Ilogin = this.loginForm.value
      this._authService.login(obj).pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: data => {
          this._authService.setToken(data.token)
          this._authService.setUserRole(data.userRole)
          this._router.navigate(['home'])
          this._authService.setIsLoggedIn(true)
          this._snackBarService.openSnackBar(data.message)
          console.log(data)
        },
        error: err => {
          console.log(err);
          this._snackBarService.openSnackBar(err.error.message)
        }
      })
    }
  }

  onsignUp(){
    if(this.signUpForm.valid){
      let obj : Iregister = this.signUpForm.value
      this._authService.register(obj).pipe(
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: data => {
          this.alreadyHasAccount = true
        },
        error: err => {
          console.log(err);
          this._snackBarService.openSnackBar(err.error.message)
        }
      })
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next()
    this.destroy$.complete()
  }

}
