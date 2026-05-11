// features/inventory/pages/product-form/product-form.ts

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { InventoryService } from '../../../../core/services/inventory.service'; // Asegura esta ruta
import { Product } from '../../../../core/models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './product-form.html'
})
export class ProductForm implements OnInit {
  productForm: FormGroup;
  esEdicion = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private inventoryService: InventoryService // <--- AGREGAR ESTO AQUÍ
  ) {
    this.productForm = this.fb.group({
      id: [null], // Añadimos el ID al formulario (aunque sea oculto)
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      categoria: ['', Validators.required],
      precio: ['', [Validators.required, Validators.min(0.5)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      imagenUrl: ['']
    });
  }

  ngOnInit(): void {
    const idStr = this.route.snapshot.paramMap.get('id');
    
    if (idStr) {
      this.esEdicion = true;
      const id = Number(idStr);
      
      // Añadimos el tipo (producto: Product | undefined) para evitar el error de 'any'
      this.inventoryService.getProductById(id).subscribe((producto: Product | undefined) => {
        if (producto) {
          this.productForm.patchValue(producto);
        }
      });
    }
  }

  // features/inventory/pages/product-form/product-form.ts

guardar() {
  if (this.productForm.invalid) return;

  const datos = this.productForm.value;

  if (this.esEdicion) {
    this.inventoryService.updateProduct(datos).subscribe(() => {
      // Al usar el servicio con localStorage, esto ya es persistente
      this.router.navigate(['/inventario']);
    });
  } else {
    this.inventoryService.addProduct(datos).subscribe(() => {
      this.router.navigate(['/inventario']);
    });
  }
}

}