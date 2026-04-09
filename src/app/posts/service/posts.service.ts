import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable, Subject } from 'rxjs';
import { Ipost } from 'src/app/shared/model/posts';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostsService {

  constructor(
    private _httpClient : HttpClient
  ) { }

  BASE_URL : string = environment.POST_URL
  POST_URL : string = `${this.BASE_URL}/posts.json`

  private removePost$ : Subject<string> = new Subject<string>()
    removePostObs$ : Observable<string> = this.removePost$.asObservable()
    setRemovePost(id : string){
      this.removePost$.next(id)
    }

  private updatePost$ : Subject<Ipost> = new Subject<Ipost>()
  updatePostObs$ : Observable<Ipost> = this.updatePost$.asObservable()
  setUpdatePost(post : Ipost){
    this.updatePost$.next(post)
  }

  fetchPosts() : Observable<any>{
    return this._httpClient.get(this.POST_URL).pipe(
      map((data : any) => {
        let postObj : Array<Ipost> = []

        for (const key in data) {
          postObj.unshift({...data[key], id : key})
        }

        return postObj
      })
    )
  }

  createPost(post : Ipost) : Observable<any>{
    return this._httpClient.post(this.POST_URL, post)
  }
   
  removePost(id : string) : Observable<any>{
    let REMOVE_URL : string = `${this.BASE_URL}/posts/${id}.json`
    return this._httpClient.delete(REMOVE_URL)
  }

  updatePost(updatePost : Ipost) : Observable<Ipost>{
    let UPDATED_URL : string = `${this.BASE_URL}/posts/${updatePost.id}.json`
    return this._httpClient.patch<Ipost>(UPDATED_URL, updatePost)
  }

}
