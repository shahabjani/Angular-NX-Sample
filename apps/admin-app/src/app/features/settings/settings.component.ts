import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="settings">
      <h2>Settings</h2>
      <div class="settings-card">
        <h3>Application Settings</h3>
        <p>Configure your application preferences here.</p>
      </div>
    </div>
  `,
  styles: [`
    .settings {
      max-width: 800px;
      margin: 0 auto;
    }
    h2 {
      margin-bottom: 2rem;
      color: #333;
    }
    .settings-card {
      background: white;
      padding: 2rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    h3 {
      margin: 0 0 1rem 0;
      color: #667eea;
    }
  `]
})
export class SettingsComponent {
}

