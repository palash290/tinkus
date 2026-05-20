import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-outlets-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="outlets">
      <p class="section-label">All Outlets</p>
      <h2 class="section-title">Our Outlets in Indore</h2>
      <div class="outlets-grid">
        <div class="outlet-card" *ngFor="let outlet of outlets">
          <div class="outlet-name">{{ outlet.name }}</div>
          <div class="outlet-location">{{ outlet.location }}</div>
          <p class="outlet-address">{{ outlet.address }}</p>
        </div>
      </div>
    </section>
  `
})
export class OutletsSectionComponent {
  outlets = [
    {
      name: "Tinku's City Center",
      location: 'South Tukoganj',
      address: 'City Centre, No.570, Yeshwant Niwas Rd, Mahatma Gandhi Rd, Opposite High Court, South Tukoganj, Madhya Pradesh 452001'
    },
    {
      name: "Tinku's Scheme 54",
      location: 'Scheme 54',
      address: 'Rajat Jayanti Complex, A13-14, Scheme 54 PU4, Madhya Pradesh 452010'
    },
    {
      name: "Tinku's Metro Tower",
      location: 'PU4, Scheme 54',
      address: 'H-2 Metro Tower, PU4, Scheme 54, Madhya Pradesh 452010'
    },
    {
      name: "Tinku's Bhawarkua",
      location: 'Bhawarkua Square',
      address: 'Bhawarkua Main Rd, Bhawarkua Square, Madhya Pradesh 452001'
    },
    {
      name: "Tinku's Scheme 140",
      location: 'The Zodiac Mall',
      address: 'G-1, Ground Floor, The Zodiac Mall, Main Road, in front of Agrawal Public School, Madhya Pradesh 452016'
    }
  ];
}
