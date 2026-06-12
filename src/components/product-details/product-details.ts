import { StaticData } from './../../services/static-data';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../models/iproduct';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  id:number = 0
  prod:IProduct|null = null

  constructor(private active:ActivatedRoute , private staticData:StaticData ){}
   getId(){
      this.id = Number( this.active.snapshot.paramMap.get("id") )
   }
    ngOnInit():void{
      this.getId()
      if(this.id){
        this.getpro()
      }
    }
    getpro(){
      this.prod = this.staticData.findProductById(this.id)
    }
  }

