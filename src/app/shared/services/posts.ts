import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { map, tap } from 'rxjs';
import { Ipost } from '../models/posts';
import { T } from '@angular/cdk/keycodes';

@Injectable({
  providedIn: 'root',
})
export class Posts {
   
  private readonly BASE_URL:string=environment.BASE_URL
  private readonly POSTS_URL:string=`${this.BASE_URL}/posts.json`
  private _http = inject(HttpClient)
  postsSignal = signal<Ipost[]>([])

  fetchPosts(){
    return this._http.get(this.POSTS_URL)
            .pipe(
              map((res:any)=>{
                let postsArr : Array<Ipost>=[]
                for(const key in res){
                  postsArr.push({...res[key],id:key})
                }
                return postsArr
              }),
              tap(posts=>{
                this.postsSignal.set(posts)
              })
            )
   }
}
