import { Component } from '@angular/core';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
// template:"<h4>Hiee EveryOne</h4>"
  styleUrls: ['./directives.component.css']
})
export class DirectivesComponent {

  arr:number[]=[45,2,3,45,6];
  age:number=0;
msg:any="Hiee";


}
