import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Ilogin, Iregister } from '../model/auth';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(
    private _httpClient : HttpClient
  ) { }

  AUTH_URL : string = environment.AUTH_URL

  private isLoggedInSub$ : BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false)
  isLoggedInObs$ : Observable<boolean> = this.isLoggedInSub$.asObservable()
  setIsLoggedIn(flag : boolean){
    this.isLoggedInSub$.next(flag)
  }

  register(userDetails : Iregister) : Observable<any>{
    return this._httpClient.post(`${this.AUTH_URL}/api/auth/register`, userDetails)
  }

  login(user : Ilogin) : Observable<any>{
    return this._httpClient.post(`${this.AUTH_URL}/api/auth/login`, user)
  }

  setToken(token : string){
    localStorage.setItem('token' , token)
  }

  setUserRole(userRole : string){
    localStorage.setItem('userRole', userRole)
  }

  getToken(){
    localStorage.getItem('token')
  }

  getUserRole(){
    localStorage.getItem('userRole')
  }

  logout(){
    localStorage.clear
  }
}
