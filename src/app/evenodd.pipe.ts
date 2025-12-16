import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'evenodd'
})
export class EvenoddPipe implements PipeTransform {

  transform(value: number, ...args: unknown[]): string {

    if(value%2==0){
      return "EVEN NUMBER"+value;
    }else{
       return "ODD NUMBER"+value ;
    }
   

  }

}
