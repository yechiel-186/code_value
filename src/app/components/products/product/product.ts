import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { ProductService } from '../../../services/product';
import { IProduct } from '../../../models/product';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product',
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './product.html',
  styleUrl: './product.scss'
})
export class Product implements OnInit, OnChanges {
  id: number = 0;
  @Input() inputId: number = 0;
  @Input() newProduct: boolean = true;
  @Output() close: EventEmitter<boolean> = new EventEmitter<boolean>();
  productForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.maxLength(30)]),
    description: new FormControl('', [Validators.maxLength(200)]),
    price: new FormControl(0, [Validators.required, Validators.min(1)])
  });
  productDetails: IProduct = { id: 0, name: '', description: '', price: 0, creationDate: new Date() };
  constructor( private productService: ProductService) {}

  ngOnInit(): void {
    if (this.inputId != 0 && !this.newProduct) {
      this.setProductDetails(this.inputId);
    }
  }



  ngOnChanges(changes: SimpleChanges) {
    if (changes['inputId'] && changes['inputId'].currentValue !== changes['inputId'].previousValue) {
      if (this.inputId != 0) {
        this.setProductDetails(this.inputId);
      }
      else
        this.productForm.reset();
    }
  }

  setProductDetails(id: number) {
    const product = this.getProductById(id);
    if (product) {
      this.productDetails = { ...product };
      this.productForm.setValue({
        name: product.name,
        description: product.description || '',
        price: product.price
      });
    }
  }

  getProductById(id: number): IProduct | null {
    const product = this.productService.getProductById(id);
    if (product) {
      return product;
    } else {
      return null
    }
  }

  save() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    if (!this.newProduct) {
      const formValue = this.productForm.value;
      const updateProduct: IProduct = {
        id: this.productDetails.id,
        name: formValue.name || this.productDetails.name,
        description: formValue.description || this.productDetails.description,
        price: formValue.price || this.productDetails.price,
        creationDate: this.productDetails.creationDate || this.productDetails.creationDate,
      };
      this.productService.editProduct(updateProduct as IProduct);
    } else {
      this.productService.addProduct(this.productForm.value as IProduct);
    }
    this.close.emit(true);
  }
}
