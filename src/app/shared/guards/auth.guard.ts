import { inject, Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, CanLoad, Route, Router, RouterStateSnapshot, UrlSegment, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate, CanLoad {
  private _router = inject(Router)

  canLoad(route: Route, segments: UrlSegment[]): boolean | UrlTree {
    if(localStorage.getItem('token')){
      return true
    }else{
      return this._router.createUrlTree([''])
    }
  }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    if(localStorage.getItem('token')){
      return true
    }else{
      return this._router.createUrlTree([''])
    }
  }

  // canLoad(route: Route, segments: UrlSegment[]): boolean | UrlTree {
  //   if(localStorage.getItem('token')){
  //     return true
  //   }else{
  //     return false
  //   }
  // }
  
}
