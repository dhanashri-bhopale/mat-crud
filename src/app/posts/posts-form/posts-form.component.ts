import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { PostsService } from '../service/posts.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SnackbarService } from 'src/app/shared/service/snackbar.service';
import { Ipost } from 'src/app/shared/model/posts';

@Component({
  selector: 'app-posts-form',
  templateUrl: './posts-form.component.html',
  styleUrls: ['./posts-form.component.scss']
})
export class PostsFormComponent implements OnInit {

  postForm !: FormGroup
  isInEditMode : boolean = false
  editObj !: Ipost

  constructor(
    private _postService : PostsService,
    private _snackbarService : SnackbarService,
    private _matDialogRef : MatDialogRef<PostsFormComponent>,
    @Inject(MAT_DIALOG_DATA) postObj : Ipost
  ) {
    this.createForm()
    if(postObj){
      this.isInEditMode = true
      this.editObj = postObj
      this.postForm.patchValue(postObj)
    }
   }

  ngOnInit(): void {
    
  }

  createForm(){
    this.postForm = new FormGroup({
      title : new FormControl(null, [Validators.required]),
      content : new FormControl(null, [Validators.required]),
      postId : new FormControl(5)
    })
  }

  onAddPost(){
    if(this.postForm.valid){
      let postObj = this.postForm.value
      this._postService.createPost(postObj).subscribe({
        next: data => {
          console.log(data)
          this._snackbarService.openSnackBar(`The Post Added Successfully!!!`)
          this._matDialogRef.close({...postObj, id: data.name})
        }
      })
    }
  }

  onPostUpdate(){
    if(this.postForm.valid){
      let obj : Ipost = {...this.postForm.value, id : this.editObj.id}
      this._postService.updatePost(obj).subscribe({
        next: data => {
          console.log(data)
          this.postForm.reset()
          this._matDialogRef.close(obj)
          this._postService.setUpdatePost(obj)
        },
        error: err => {
          console.log(err)
        }
      })
    }
  }

}
