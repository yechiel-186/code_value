import { Injectable } from '@angular/core';
import { IProduct } from '../models/product';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: IProduct[] = [
    { id: 1, name: 'Product 1', price: 100, description: 'Product 1 description', creationDate: new Date() },
    { id: 2, name: 'Product 2', price: 200, description: 'Product 2 description', creationDate: new Date() }
  ];
  private productsSubject = new BehaviorSubject<IProduct[]>(this.products);
  productsList: Observable<IProduct[]> = this.productsSubject.asObservable();

  addProduct(product: IProduct): void {
    const currentProducts = this.productsSubject.getValue();
    currentProducts.sort((a, b) => a.id - b.id);
    product.id = currentProducts.length > 0 ? currentProducts[currentProducts.length - 1].id + 1 : 1;
    product.creationDate = new Date();
    this.productsSubject.next([...this.productsSubject.getValue(), product]);
  }

  deleteProduct(productId: number): void {
    const currentProducts = this.productsSubject.getValue();
    const updateList = currentProducts.filter(p => p.id !== productId);
    this.products = updateList;
    this.productsSubject.next(updateList);
  }

  getProductById(id: number): IProduct | undefined {
    const currentProducts = this.productsSubject.getValue();
    return currentProducts.find(product => product.id === id);
  }

  sortProducts(compareFn?: (a: any, b: any) => number): void {
    this.products.sort(compareFn);
  }

  getProducts(): Observable<IProduct[]> {
    return this.productsList;
  }

  editProduct(updatedProduct: IProduct): void {
    const currentProducts = this.productsSubject.getValue();
    const index = currentProducts.findIndex(product => product.id === updatedProduct.id);
    if (index !== -1) {
      currentProducts[index] = updatedProduct;
      this.productsSubject.next([...currentProducts]);
    }
  }
}
