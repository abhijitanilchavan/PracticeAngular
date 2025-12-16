import { Component, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-decorators',
  templateUrl: './decorators.component.html',
  styleUrls: ['./decorators.component.css']
})
export class DecoratorsComponent {

  name:any="PRITESH";
 fname:any="";
  getmsg(msg:any){
   this.fname=msg;
  }

}
