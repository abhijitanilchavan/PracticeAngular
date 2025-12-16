import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {

  @Input() cname:any="";
@Output() fathername=new EventEmitter();

sendmsg(){
  this.fathername.emit("CHAVAN SIR");
}
}
