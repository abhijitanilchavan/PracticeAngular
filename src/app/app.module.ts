import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TypescriptsComponent } from './typescripts/typescripts.component';
import { DecoratorsComponent } from './decorators/decorators.component';
import { DirectivesComponent } from './directives/directives.component';
import { PipesComponent } from './pipes/pipes.component';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from './child/child.component';

import { EvenoddPipe } from './evenodd.pipe';

@NgModule({
  declarations: [
    AppComponent,
    TypescriptsComponent,
    DecoratorsComponent,
    DirectivesComponent,
    PipesComponent,
    ChildComponent,
    EvenoddPipe,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
     FormsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
