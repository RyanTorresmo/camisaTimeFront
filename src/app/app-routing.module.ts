import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CamisaComponent } from './models/camisa/camisa.component';
import { ChuteiraComponent } from './models/chuteira/chuteira.component';
import { HomeComponent } from './models/home/home.component';


const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },       
  { path: 'camisas', component: CamisaComponent },
  { path: 'chuteiras', component: ChuteiraComponent },
  { path: '**', redirectTo: 'home' }                
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
