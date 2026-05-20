import { Component } from '@angular/core';

@Component({
  selector: 'app-about-section',
  standalone: true,
  template: `
    <section id="about">
      <div class="about-visual reveal">
        <canvas id="about-canvas"></canvas>
        <div class="about-tag">Since Years,<br>In Hearts</div>
      </div>
      <div class="about-text">
        <p class="section-label">Our Story</p>
        <h2 class="section-title">Where Everyone Comes<br>to Unwind</h2>
        <p>Tinku's has been the go-to spot for students, families, and late-night wanderers alike. From the first sip of cold coffee to the last bite of aloo tikki burger — we do comfort food right.</p>
        <p>Colourful interiors, outdoor seating, and a menu that speaks every mood — sweet, spicy, creamy, crunchy. Come once, and you'll keep coming back.</p>
        <div class="about-stats">
          <div><div class="stat-num">10K+</div><div class="stat-label">Reviews</div></div>
          <div><div class="stat-num">4.1★</div><div class="stat-label">Rating</div></div>
          <div><div class="stat-num">₹200</div><div class="stat-label">Avg / Person</div></div>
        </div>
      </div>
    </section>
  `
})
export class AboutSectionComponent {}
