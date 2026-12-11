import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Iproduct } from 'src/app/core/models/product.model';
import { ProductDataService } from 'src/app/core/services/product-data.service';

@Component({
  selector: 'app-product-pipe',
  templateUrl: './product-pipe.component.html',
  styleUrls: ['./product-pipe.component.scss']
})
export class ProductPipeComponent implements OnInit {

  constructor(private _productService : ProductDataService) { }

  @ViewChild('selectRef') selectRef !: ElementRef<HTMLSelectElement>
  inputControlValue : string = ''
  categories : string[] = []
  selectedCategory : string = ''


  onSearch(eve : Event){
    let inputValue : string = (eve.target as HTMLInputElement).value.toLowerCase()
    this.inputControlValue = inputValue
  }
  products : Iproduct[] = this._productService.fetchProduct()
  
 
  onSelectCategory(eve : Event){
    this.selectedCategory = (eve.target as  HTMLSelectElement).value
    // console.log((eve.target as  HTMLSelectElement).value)
  }
  

  ngOnInit(): void {
    let categories : string[] = this.products.map(ele => ele.category)
    this.categories = [...new Set(categories)]
  }
}
