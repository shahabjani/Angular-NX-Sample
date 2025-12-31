import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart">
      <h2>Shopping Cart</h2>
      <div class="cart-content">
        <p>Your cart is currently empty.</p>
        <p>Total items: {{ itemCount() }}</p>
      </div>
    </div>
  `,
  styles: [`
    .cart {
      max-width: 800px;
      margin: 0 auto;
    }
    h2 {
      margin-bottom: 2rem;
      color: #333;
    }
    .cart-content {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
  `]
})
export class CartComponent {
  itemCount = signal(0);
}

