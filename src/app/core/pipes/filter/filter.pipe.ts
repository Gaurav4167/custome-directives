import { ElementRef, Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../../models/product.model';

@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {

  transform(value: Iproduct[], inputControlValue: string, categoryValue :  string) {

    // console.log(categoryValue.value)

    if (!inputControlValue && !categoryValue) {
      return value
    }
    if(!inputControlValue && categoryValue){
      value = value.filter(ele =>  ele.category.toLocaleLowerCase() === categoryValue.toLocaleLowerCase())
      return value
    }

    // else if(!categoryValue && !inputControlValue){
    //  return value
    // }
    // else if(inputControlValue){
    //   value = value.filter(ele => ele.category.toLocaleLowerCase() === inputControlValue.toLocaleLowerCase())
    //   return value
    // }
    if(inputControlValue && categoryValue){
      // console.log(true)
      value = value.filter(ele => ele.pName.toLocaleLowerCase().includes(inputControlValue) && ele.category.toLocaleLowerCase() === categoryValue.toLocaleLowerCase())
      return value
    }

    value = value.filter(ele => ele.pName.toLocaleLowerCase().includes(`${ inputControlValue }`))
    return value

   
  }

}
