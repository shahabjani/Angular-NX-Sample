import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
}

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products">
      <h2>Our Products</h2>
      <div class="products-grid">
        @for (product of products(); track product.id) {
          <div class="product-card">
            <h3>{{ product.name }}</h3>
            <p class="description">{{ product.description }}</p>
            <p class="price">\${{ product.price }}</p>
            <button class="add-to-cart">Add to Cart</button>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .products {
      max-width: 1200px;
      margin: 0 auto;
    }
    h2 {
      margin-bottom: 2rem;
      color: #333;
    }
    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 1.5rem;
    }
    .product-card {
      background: white;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
      transition: transform 0.2s;
    }
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }
    .product-card h3 {
      margin: 0 0 0.5rem 0;
      color: #333;
    }
    .description {
      color: #666;
      margin: 0.5rem 0;
      font-size: 0.9rem;
    }
    .price {
      font-size: 1.5rem;
      font-weight: bold;
      color: #f5576c;
      margin: 1rem 0;
    }
    .add-to-cart {
      width: 100%;
      padding: 0.75rem;
      background: #f5576c;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: background-color 0.3s;
    }
    .add-to-cart:hover {
      background: #e0455a;
    }
  `]
})
export class ProductsComponent {
  products = signal<Product[]>([
    { id: 1, name: 'Product 1', price: 29.99, description: 'Amazing product description' },
    { id: 2, name: 'Product 2', price: 39.99, description: 'Another great product' },
    { id: 3, name: 'Product 3', price: 49.99, description: 'Premium quality item' }
  ]);
}

