import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { InventoryService } from '../../../../core/services/inventory.service';
import { Product } from '../../../../core/models/product.model';


@Component({
  selector: 'app-inventory-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './inventory-list.html'
})
export class InventoryListComponent implements OnInit {

  // 1. La señal que guarda lo que el usuario escribe
  searchTerm = signal('');

  // 2. Cambiamos la señal de productos (la que ya tenías)
  productos = signal<Product[]>([]);

  // 3. LA MAGIA: Una señal computada que se filtra sola
  productosFiltrados = computed(() => {
    const term = this.searchTerm().toLowerCase();
    if (!term) return this.productos(); // Si no hay búsqueda, muestra todo

    return this.productos().filter(p => 
      p.nombre.toLowerCase().includes(term) || 
      p.categoria.toLowerCase().includes(term)
    );
  });

  constructor(private inventoryService: InventoryService) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos() {
    this.inventoryService.getProducts().subscribe({
      next: (data: any) => this.productos.set(data),
      error: (err: any) => console.error('Error al cargar productos', err)
    });
  }


  eliminarProducto(id: number | undefined) {
  if (id === undefined) return;

  // Una confirmación básica para no borrar por accidente
  const confirmar = confirm('¿Seguro que quieres eliminar este producto?');

  if (confirmar) {
    this.inventoryService.deleteProduct(id).subscribe({
      next: () => {
        // Opción A: Volver a cargar la lista del servicio
        this.cargarProductos(); 
        
        // Opción B (Más rápida): Filtrar la señal localmente
        // this.productos.update(prev => prev.filter(p => p.id !== id));
        
        console.log(`Producto ${id} eliminado localmente`);
      },
      error: (err) => console.error('Error al eliminar', err)
    });
  }
}

}

