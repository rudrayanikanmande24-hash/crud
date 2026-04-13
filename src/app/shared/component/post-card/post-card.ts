import { Component, Input } from '@angular/core';
import { Ipost } from '../../models/posts';
import { MATERIAL_IMPORTS } from '../../const/material';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-post-card',
  imports: [...MATERIAL_IMPORTS,RouterLink],
  templateUrl: './post-card.html',
  styleUrl: './post-card.scss',
})
export class PostCard {
@Input() postObj !: Ipost

 constructor(private router: Router) {}


}
