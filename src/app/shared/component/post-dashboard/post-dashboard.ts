import { Component, inject, OnInit } from '@angular/core';
import { Posts } from '../../services/posts';
import { PostCard } from '../post-card/post-card';

@Component({
  selector: 'app-post-dashboard',
  imports: [PostCard],
  templateUrl: './post-dashboard.html',
  styleUrl: './post-dashboard.scss',
})
export class PostDashboard implements OnInit{
 postArr : any //from signals >> postService
 _postService = inject(Posts)
 
 ngOnInit(): void {
   this._postService.fetchPosts().subscribe({
      next: (data) => {
        this.postArr = data;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
 }

