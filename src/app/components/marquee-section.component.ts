import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-marquee-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="marquee-strip">
      <div class="marquee-track">
        <ng-container *ngFor="let item of doubledItems">
          <span class="marquee-item">{{ item }}<span class="marquee-dot">✦</span></span>
        </ng-container>
      </div>
    </div>
  `
})
export class MarqueeSectionComponent {
  private items = ['Cold Coffee', 'Brownie Blast', 'Aloo Tikki Burger', 'Masala Sandwich', 'Hakka Noodles', 'Tandoori Pasta', 'Kit Kat Shake', 'Cheese Chutney Sandwich', 'Masala Dosa', 'Chilli Garlic Pops', 'Open Till Midnight', 'Outdoor Seating'];
  doubledItems = [...this.items, ...this.items, ...this.items, ...this.items];
}
