import { Component, Input, OnInit } from '@angular/core';
import { Ipost } from 'src/app/shared/model/posts';
import { PostsService } from '../service/posts.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from 'src/app/shared/component/get-confirm/get-confirm.component';
import { Observable, Subject } from 'rxjs';
import { PostsFormComponent } from '../posts-form/posts-form.component';

@Component({
  selector: 'app-posts-card',
  templateUrl: './posts-card.component.html',
  styleUrls: ['./posts-card.component.scss']
})
export class PostsCardComponent implements OnInit {
  @Input() postObj !: Ipost

  constructor(
    private _postService : PostsService,
    private _matDialog : MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.width = '450px',
    matConfig.data = `Are you Sure, You Want to Remove this Post <strong>${this.postObj.title}</strong>`

    let matDialogRef = this._matDialog.open(GetConfirmComponent, matConfig)
    matDialogRef.afterClosed().subscribe(res => {
      if(res){
        this._postService.removePost(this.postObj.id).subscribe({
          next: data => {
            this._postService.setRemovePost(this.postObj.id)
          }
        })
      }
    })
  }

  onEdit(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.width = '450px',
    matConfig.data = this.postObj
    let matDialogRef = this._matDialog.open(PostsFormComponent, matConfig)
  }

}
