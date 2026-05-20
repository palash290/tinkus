import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

type Category = 'all' | 'drinks' | 'food' | 'snacks';

@Component({
  selector: 'app-menu-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="menu">
      <div class="menu-header">
        <div>
          <p class="section-label" style="color:var(--gold)">What We Serve</p>
          <h2 class="section-title">Our Menu</h2>
        </div>
        <div class="menu-tabs">
          <button class="tab-btn" [class.active]="active==='all'" (click)="active='all'">All</button>
          <button class="tab-btn" [class.active]="active==='drinks'" (click)="active='drinks'">Drinks</button>
          <button class="tab-btn" [class.active]="active==='food'" (click)="active='food'">Food</button>
          <button class="tab-btn" [class.active]="active==='snacks'" (click)="active='snacks'">Snacks</button>
        </div>
      </div>
      <div class="menu-grid">
        <div class="menu-card" *ngFor="let m of filtered()">
          <span class="menu-popular" *ngIf="m.popular">Popular</span>
          <span class="menu-emoji">{{ m.emoji }}</span>
          <div class="menu-name">{{ m.name }}</div>
          <div class="menu-desc">{{ m.desc }}</div>
          <div class="menu-price">{{ m.price }}</div>
        </div>
      </div>
    </section>
  `
})
export class MenuSectionComponent {
  active: Category = 'all';
  menuItems = [
    { name: 'Masala Sandwich', desc: 'Spiced veggies in buttered toasted bread', price: '₹60', emoji: '🥪', category: 'food', popular: true },
    { name: 'Brownie Cold Coffee', desc: 'Rich espresso meets warm fudgy brownie', price: '₹120', emoji: '☕', category: 'drinks', popular: true },
    { name: 'Aloo Tikki Burger', desc: 'Crispy tikki, fresh veggies, tangy sauces', price: '₹80', emoji: '🍔', category: 'food', popular: true },
    { name: 'Strawberry Shake', desc: 'Fresh strawberry blended thick and creamy', price: '₹90', emoji: '🍓', category: 'drinks', popular: true },
    { name: 'Cold Coffee + Ice Cream', desc: 'Double indulgence in a tall glass', price: '₹110', emoji: '🍦', category: 'drinks', popular: false },
    { name: 'Masala Dosa', desc: "Crispy South Indian classic, Tinku's style", price: '₹80', emoji: '🫓', category: 'food', popular: true },
    { name: 'Chocolate Shake', desc: 'Dark chocolate blended with full-fat milk', price: '₹90', emoji: '🍫', category: 'drinks', popular: false },
    { name: 'Kit Kat Shake', desc: 'Crushed Kit Kat swirled into creamy vanilla', price: '₹130', emoji: '🍬', category: 'drinks', popular: false },
    { name: 'Paneer Sandwich', desc: 'Spiced cottage cheese with green chutney', price: '₹80', emoji: '🧀', category: 'food', popular: false },
    { name: 'Chilli Garlic Potato Pops', desc: 'Crispy potatoes tossed in chilli garlic sauce', price: '₹90', emoji: '🌶️', category: 'snacks', popular: false },
    { name: 'Veg Hakka Noodles', desc: 'Indo-Chinese wok-tossed noodles', price: '₹100', emoji: '🍜', category: 'food', popular: false },
    { name: 'Tandoori Pasta', desc: 'Smoky tandoori spices meet al-dente pasta', price: '₹110', emoji: '🍝', category: 'food', popular: false }
  ] as const;

  filtered() {
    return this.menuItems.filter((m) => this.active === 'all' || m.category === this.active);
  }
}
