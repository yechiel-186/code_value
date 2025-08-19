import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Add this import
import { ProductService } from '../../services/product';
import { Product } from './product/product';
import { IProduct } from '../../models/product';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule, Product],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products {
  products: IProduct[] = [];
  displayProducts: IProduct[] = [];
  searchTerm: string = '';
  displayProduct = false;
  displayProductId = 0;
  newProduct: boolean = true;
  sortBy: string = 'name';

  constructor(private productService: ProductService) {
    this.getProducts();
  }

  deleteProduct(productId: number): void {
    this.productService.deleteProduct(productId);
    if (this.displayProductId === productId) {
      this.displayProduct = false;
      this.displayProductId = 0;
    }
    this.sortProducts();
  }

  addProduct(): void {
    this.displayProduct = true;
    this.newProduct = true;
    this.displayProductId = 0;
  }

  viewProduct(productId: number): void {
    this.displayProductId = productId;
    this.displayProduct = true;
    this.newProduct = false;
  }

  getProducts(): void {
    this.productService.getProducts().subscribe(products => {
      this.products = products;
      this.displayProducts = products;
    });
  }

  searchProduct() {
    this.displayProducts = this.products.filter(product => {
      return product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
    });
  }

  closeProduct(event: boolean): void {
    if (event) {
      this.displayProduct = false;
      this.displayProductId = 0;
      this.newProduct = true;
      this.sortProducts();
    }
  }

  sortProducts(): void {
    if (this.sortBy === 'name') {
      this.displayProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortBy === 'date') {
      this.displayProducts.sort((a, b) => new Date(b.creationDate).getTime() - new Date(a.creationDate).getTime());
    }
  }
}
