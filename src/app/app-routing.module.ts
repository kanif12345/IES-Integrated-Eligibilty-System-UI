import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginpageComponent } from './loginpage/loginpage.component';
import { SinginpageComponent } from './singinpage/singinpage.component';


const routes: Routes = [
  { path: "", component: LoginpageComponent },
  { path: "login-form", component: LoginpageComponent },
  { path: "sing-in", component: SinginpageComponent },
];




@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }

 
   