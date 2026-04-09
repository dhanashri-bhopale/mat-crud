import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostsRoutingModule } from './posts-routing.module';
import { PostsComponent } from './posts/posts.component';
import { PostsFormComponent } from './posts-form/posts-form.component';
import { PostsCardComponent } from './posts-card/posts-card.component';
import { MaterialModule } from '../material/material.module';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PostsComponent,
    PostsFormComponent,
    PostsCardComponent
  ],
  imports: [
    CommonModule,
    PostsRoutingModule,
    MaterialModule,
    ReactiveFormsModule
  ]
})
export class PostsModule {
  constructor(){
    console.log(`Post Module Downloaded!!!`)
  }
 }
