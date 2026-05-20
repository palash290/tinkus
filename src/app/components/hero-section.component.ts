import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  template: `
    <section id="hero">
      <div class="hero-content">
        <h1 class="hero-title">Tinku's<em>Café &amp; More</em></h1>
        <p class="hero-sub">Fast food, cold coffee, shakes &amp; everything that makes evenings unforgettable. Open till midnight.</p>
        <div class="hero-btns">
          <a href="#menu" class="btn-primary">Explore Menu</a>
          <a href="#location" class="btn-outline">Find Us</a>
        </div>
      </div>
      <div class="hero-badge"><span>4.1</span>10K+ Reviews<br>Google</div>
      <div class="hero-scroll"><span>Scroll</span><div class="scroll-line"></div></div>
    </section>
  `
})
export class HeroSectionComponent {}
