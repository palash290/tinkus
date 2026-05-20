import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-reviews-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="reviews">
      <div class="reviews-header reveal">
        <p class="section-label">What People Say</p>
        <div class="rating-big">
          <div class="rating-num">4.1</div>
          <div><div class="stars">★★★★☆</div><div class="rating-meta">Based on 10,622 Google Reviews</div></div>
        </div>
      </div>
      <div class="reviews-track">
        <div class="review-card" *ngFor="let r of reviews">
          <div class="review-quote">"</div>
          <div class="review-stars">{{ stars(r.stars) }}</div>
          <p class="review-text">{{ r.text }}</p>
          <div class="review-author">{{ r.author }}</div>
        </div>
      </div>
    </section>
  `
})
export class ReviewsSectionComponent {
  reviews = [
    { text: "Tinku's Aloo tikki burger with fries and amazing cold coffee. Great service. This place never disappoints!", author: 'Rohan M.', stars: 5 },
    { text: 'Best and cheapest place for breakfast or evening snacks. Loved the ambiance. Cheese baked samosa and blackcurrant ice cream shake are absolute must-tries.', author: 'Priya S.', stars: 5 },
    { text: "Late night it's open and Tinku's always offers a great taste. Nothing beats their brownie cold coffee at 11 PM!", author: 'Akash K.', stars: 4 },
    { text: 'Hot chocolate was hands down the best I\'ve had. The outdoor seating area is really cozy.', author: 'Nikita P.', stars: 5 }
  ];

  stars(score: number): string {
    return '★'.repeat(score) + '☆'.repeat(5 - score);
  }
}
