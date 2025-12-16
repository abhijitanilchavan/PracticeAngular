import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrls: ['./pipes.component.css']
})
export class PipesComponent {

  currentdate=new Date();
  name:any="priyanka"
  mark:number=4567;
  rupees:number=34;
  numm:number=2;
}
