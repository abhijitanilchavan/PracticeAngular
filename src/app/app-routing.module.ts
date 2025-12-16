import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TypescriptsComponent } from './typescripts/typescripts.component';
import { DecoratorsComponent } from './decorators/decorators.component';
import { DirectivesComponent } from './directives/directives.component';
import { PipesComponent } from './pipes/pipes.component';

const routes: Routes = [
  {path:'',redirectTo:'',pathMatch:'full'},
  {path:'ts',component:TypescriptsComponent},
  {path:'decorators',component:DecoratorsComponent},
  {path:'directives',component:DirectivesComponent},
  {path:'pipes',component:PipesComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
