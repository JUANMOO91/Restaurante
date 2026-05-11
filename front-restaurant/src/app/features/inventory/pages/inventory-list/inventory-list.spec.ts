import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach } from 'vitest'; // Importación para Vitest
import { InventoryListComponent } from './inventory-list'; // <--- Nombre corregido
import { RouterModule } from '@angular/router';
import { provideRouter } from '@angular/router';

describe('InventoryListComponent', () => { // <--- Nombre corregido
  let component: InventoryListComponent;
  let fixture: ComponentFixture<InventoryListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryListComponent], // Al ser Standalone, se importa aquí
      providers: [
        provideRouter([]) // Necesario porque tu componente usa RouterModule
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(InventoryListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Ejecuta ngOnInit
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});