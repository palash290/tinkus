import { Component } from '@angular/core';

@Component({
  selector: 'app-location-section',
  standalone: true,
  template: `
    <section id="location">
      <canvas id="location-canvas"></canvas>
      <div class="location-info">
        <p class="section-label">Find Us</p>
        <h2 class="section-title" style="color:var(--cream)">Come Visit<br>Us Today</h2>
        <div class="info-row"><div class="info-icon">📍</div><div><div class="info-label">Address</div><div class="info-value">Rajat Jayanti Complex, A13-14, Scheme 54 PU4 — 452010</div></div></div>
        <div class="info-row"><div class="info-icon">🕐</div><div><div class="info-label">Hours</div><div class="info-value">Open Daily · Closes at 12 AM Midnight</div></div></div>
        <div class="info-row"><div class="info-icon">📞</div><div><div class="info-label">Phone</div><div class="info-value">098933 78883</div></div></div>
        <div class="info-row"><div class="info-icon">💰</div><div><div class="info-label">Budget</div><div class="info-value">₹200 – ₹400 per person</div></div></div>
        <div style="margin-top:2.5rem;display:flex;gap:1rem;">
          <a href="http://www.tinkuscafe.com/" target="_blank" class="btn-primary">Website</a>
          <a href="https://maps.google.com/?q=Tinku%27s+Cafe+Scheme+54" target="_blank" class="btn-outline" style="border-color:rgba(255,255,255,.3);color:var(--cream)">Get Directions</a>
        </div>
      </div>
    </section>
  `
})
export class LocationSectionComponent {}
