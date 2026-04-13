import { Routes } from '@angular/router';
import { PostDashboard } from './shared/component/post-dashboard/post-dashboard';
import { PostForm } from './shared/component/post-form/post-form';
import { PostDetails } from './shared/component/post-details/post-details';

export const routes: Routes = [
    {
        path:'',
        component:PostDashboard
    },{
        path:'posts',
        component:PostDashboard
    },{
        path:'posts/add',
        component:PostForm
    },{
        path:'posts/:postId',
        component:PostDetails
    },{
        path:'posts/edit/:postId',
        component:PostForm
    }
];
