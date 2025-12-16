import { Component } from '@angular/core';
import { Employee } from '../employee';

@Component({
  selector: 'app-typescripts',
  templateUrl: './typescripts.component.html',
  styleUrls: ['./typescripts.component.css']
})
export class TypescriptsComponent {

name:string="Abhijit";
numm:number=89;
adress:any="pune";

printname(){
  console.log(this.name);
  console.log(this.numm);
  console.log(this.adress);
}

nums:number[]=[23,78,2,1,9,45];

printarray(){
  console.log(this.nums);
  console.log(this.nums.sort())
  console.log(this.nums.sort((n,n1)=>n1-n))
  console.log(this.nums.filter(n=>n%2==0));
  console.log(this.nums.map(n=>n*n));
}

namee:string[]=["nikhi","uday","umesh","ajay","nitin","adi","devendra"];

printnam(){
  console.log(this.namee);
  console.log(this.namee.sort())
  console.log(this.namee.sort((n,n2)=>n2.localeCompare(n)));
  console.log(this.namee.filter((n)=>n.startsWith('a')));
  console.log(this.namee.map((a)=>a.concat('shan')))
}

addition(a:number,b:number){
  let c=a+b;
  alert(`Addition of ${a} and ${b} is ${c}`);
}

s1={
   id:12,
  name:"jeetendra",
  hometown:"mumbai"
 
}
printobj(){
  console.log(this.s1);
}


e1:Employee={
  eid:45,
  ename:"narendra",
  adress:"delhi"
}

e2:Employee={
  eid:10,
  ename:"rani",
  adress:"pune"
}

objarr:Employee[]=[this.e1,this.e2];

printArrayObject(){
  console.log(this.objarr);
}

sname:string="priya";
printsname(name:any){
alert(name);
}

bgcolor:any="blue"

}
