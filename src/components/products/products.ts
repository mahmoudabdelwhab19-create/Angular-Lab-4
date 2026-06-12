import { StaticData } from './../../services/static-data';
import { Component , OnInit } from '@angular/core';
import { IProduct } from '../../models/iproduct';
import { NgClass, NgStyle } from '@angular/common';
import { ICategory } from '../../models/icategory';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-products',
  imports: [NgStyle, NgClass, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class products implements OnInit{  
  productList!: IProduct[];
  filterdList!: IProduct[];
  productCat!:ICategory[];
  selectedCategory: number = 0;
  constructor(private staticData:StaticData) {
   
  }

  
  getAll(){
  return  this.staticData.getAllProducts()
  }

  ngOnInit(): void {
    this.filterdList = this.staticData.getAllProducts();
    this.productCat = this.staticData.getProductCategory()
  }

  onCategoryChange(event: any) {
    this.selectedCategory = Number(event.target.value);
    this.filterProduct();
  }

  filterProduct() {
  if(this.selectedCategory ===0)
  {
  return   this.filterdList = this.staticData.getAllProducts()
  }
  else{
 return this.filterdList = this.staticData.filteredProducts(this.selectedCategory)
}
}

del(id:number){
  this.staticData.deleteProduct(id)
}

}