import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SpinnerService } from './shared/service/spinner.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit{
  title = 'mat-crud';

  isLoading : boolean = false

  constructor(
    private _spinnerService : SpinnerService,
    private _cdr : ChangeDetectorRef
  ){}

  ngOnInit(): void {
    this._spinnerService.spinnerSub$.subscribe({
      next: data => {
        this.isLoading = data
        this._cdr.detectChanges()
      },
      error: err => {
        console.log(err)
      }
    })
  }
}
