import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home">
      <h2>Welcome to Our Store</h2>
      <p>Discover amazing products and great deals!</p>
    </div>
  `,
  styles: [`
    .home {
      text-align: center;
      padding: 3rem;
    }
    h2 {
      font-size: 2.5rem;
      margin-bottom: 1rem;
      color: #333;
    }
    p {
      font-size: 1.2rem;
      color: #666;
    }
  `]
})
export class HomeComponent {
}

