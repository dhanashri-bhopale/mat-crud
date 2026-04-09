import { Component, OnInit } from '@angular/core';
import { PostsService } from '../service/posts.service';
import { Ipost } from 'src/app/shared/model/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { PostsFormComponent } from '../posts-form/posts-form.component';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';

@Component({
  selector: 'app-posts',
  templateUrl: './posts.component.html',
  styleUrls: ['./posts.component.scss']
})
export class PostsComponent implements OnInit {
  postArray : Array<Ipost> = []

  constructor(
    private _potService : PostsService,
    private _matDialog : MatDialog,
    private _snackbarService : SnackbarService
  ) { }

  ngOnInit(): void {
    this.getPosts()
    this.removePost()
    this.updatepost()
  }

  getPosts(){
    this._potService.fetchPosts().subscribe({
      next: data => {
        console.log(data)
        this.postArray = data
      },
      error: err => {
        console.log(err)
      }
    })
  }

  onPostAdd(){
    let matConfig = new MatDialogConfig()
    matConfig.disableClose = true
    matConfig.width = '500px'

    let matDialogRef = this._matDialog.open(PostsFormComponent, matConfig)
    matDialogRef.afterClosed().subscribe(res => {
      this.postArray.unshift(res)
      this._snackbarService.openSnackBar(`${res.title} Post Added Successfully!!!`)
    })
  }

  removePost(){
    this._potService.removePostObs$.subscribe(id => {
      console.log(id)
      let getIndex = this.postArray.findIndex(p => p.id === id)
      this.postArray.splice(getIndex, 1)
      this._snackbarService.openSnackBar(`Your post Removed Successfully!!!`)
    })
  }

  updatepost(){
    this._potService.updatePostObs$.subscribe(updatedPost => {
      let getIndex = this.postArray.findIndex(p => p.id === updatedPost.id)
      this.postArray[getIndex] = updatedPost
      this._snackbarService.openSnackBar(`Your Post ${updatedPost.title} Updated Successfully!!!`)
    })
  }

}
