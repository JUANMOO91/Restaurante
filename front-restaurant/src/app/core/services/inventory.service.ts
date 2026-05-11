import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  
  // Lista expandida con imágenes y stocks variados para probar los colores
  private mockProductos: Product[] = [
    { 
      id: 1, nombre: 'Pizza Pepperoni', categoria: 'Platillos', precio: 15.50, stock: 12, 
      imagenUrl: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=500' 
    },
    { 
      id: 2, nombre: 'Hamburguesa Doble', categoria: 'Platillos', precio: 12.99, stock: 25, 
      imagenUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500' 
    },
    { 
      id: 3, nombre: 'Ensalada César', categoria: 'Entradas', precio: 8.50, stock: 45, 
      imagenUrl: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?q=80&w=500' 
    },
    { 
      id: 4, nombre: 'Pasta Carbonara', categoria: 'Platillos', precio: 14.00, stock: 8, 
      imagenUrl: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=500' 
    },
    { 
      id: 5, nombre: 'Refresco de Cola', categoria: 'Bebidas', precio: 2.50, stock: 60, 
      imagenUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500' 
    },
    { 
      id: 6, nombre: 'Cerveza Artesanal', categoria: 'Bebidas', precio: 5.50, stock: 28, 
      imagenUrl: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?q=80&w=500' 
    },
    { 
      id: 7, nombre: 'Pastel de Chocolate', categoria: 'Postres', precio: 6.00, stock: 10, 
      imagenUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=500' 
    },
    { 
      id: 8, nombre: 'Saco de Harina', categoria: 'Ingredientes', precio: 20.00, stock: 5, 
      imagenUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=500' 
    },
    { 
      id: 9, nombre: 'Café en Grano', categoria: 'Bebidas', precio: 18.00, stock: 14, 
      imagenUrl: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?q=80&w=500' 
    },
    { 
      id: 10, nombre: 'Vino Tinto', categoria: 'Bebidas', precio: 25.00, stock: 35, 
      imagenUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=500' 
    }
  ];

  constructor() {}

  getProducts(): Observable<Product[]> {
    return of(this.mockProductos);
  }

  getProductById(id: number): Observable<Product | undefined> {
    const producto = this.mockProductos.find(p => p.id === id);
    return of(producto);
  }

  deleteProduct(id: number): Observable<boolean> {
    this.mockProductos = this.mockProductos.filter(p => p.id !== id);
    return of(true);
  }

  updateProduct(updatedProduct: Product): Observable<boolean> {
    const index = this.mockProductos.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      this.mockProductos[index] = updatedProduct;
    }
    return of(true);
  }

  addProduct(newProduct: Product): Observable<boolean> {
    const nextId = this.mockProductos.length > 0 
      ? Math.max(...this.mockProductos.map(p => p.id || 0)) + 1 
      : 1;
    
    this.mockProductos.push({ ...newProduct, id: nextId });
    return of(true);
  }
}