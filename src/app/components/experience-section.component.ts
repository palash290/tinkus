import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-experience-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="experience">
      <p class="section-label">Why Choose Us</p>
      <h2 class="section-title">The Tinku's Experience</h2>
      <div class="exp-grid">
        <div class="exp-card reveal" *ngFor="let item of items">
          <div class="exp-icon">{{ item.icon }}</div>
          <div class="exp-title">{{ item.title }}</div>
          <p class="exp-desc">{{ item.desc }}</p>
          <div class="exp-num">{{ item.num }}</div>
        </div>
      </div>
    </section>
  `
})
export class ExperienceSectionComponent {
  items = [
    { icon: '🌿', title: 'Vegetarian Friendly', desc: 'Entire menu is thoughtfully vegetarian. Every dish crafted with fresh ingredients and Indian flavours.', num: '01' },
    { icon: '🌙', title: 'Open Till Midnight', desc: 'Late-night cravings met with a full menu and great service. Perfect for those after-movie meals.', num: '02' },
    { icon: '🪑', title: 'Outdoor Seating', desc: 'Breezy evenings under open skies. Enjoy your brownie cold coffee in our colourful outdoor space.', num: '03' },
    { icon: '👦', title: "Kids' Menu", desc: 'A special selection for the little ones. Great flavours scaled down to perfect little portions.', num: '04' },
    { icon: '💸', title: 'Budget Friendly', desc: 'Full meals for ₹200–₹400 per person. No compromise on quality, none on your wallet either.', num: '05' },
    { icon: '⭐', title: 'Loved by Everyone', desc: '10,600+ Google reviews, a 4.1 rating, and a fiercely loyal community of regulars.', num: '06' }
  ];
}
