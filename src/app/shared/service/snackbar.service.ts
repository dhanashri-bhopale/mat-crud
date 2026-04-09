import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private _snackbar : MatSnackBar
  ) { }

  openSnackBar(data : string){
    this._snackbar.open(data, 'Close', {
      horizontalPosition : 'right',
      verticalPosition: 'bottom',
      duration: 2500
    })
  }
}
