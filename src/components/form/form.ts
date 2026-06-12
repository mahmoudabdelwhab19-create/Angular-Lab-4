import { StaticData } from './../../services/static-data';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from '../../models/iproduct';
import { ICategory } from '../../models/icategory';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form implements OnInit {
  productCat!: ICategory[];

  newProduct: IProduct = {} as IProduct;

  isEdit = false;

  constructor(
    private staticData: StaticData,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) {}

  ngOnInit() {
    this.productCat = this.staticData.getProductCategory();

    const id = Number(this.activeRoute.snapshot.paramMap.get('id'));

    if (id) {
      const product = this.staticData.findProductById(id);

      if (product) {
        this.newProduct = { ...product };
        this.isEdit = true;
      }
    }
  }

  handleSubmit() {
    if (this.isEdit) {
      this.staticData.edit(this.newProduct.id, this.newProduct);
    } else {
      this.staticData.createproduct(this.newProduct);
    }

    this.router.navigateByUrl('/products');
  }
}