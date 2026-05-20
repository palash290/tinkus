import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-section',
  standalone: true,
  template: `
    <footer>
      <div class="footer-logo">Tinku's</div>
      <div class="footer-copy">© 2025 Tinku's Café. All rights reserved.</div>
      <div class="footer-links">
        <a href="http://www.tinkuscafe.com/">Website</a>
        <a href="https://www.swiggy.com/restaurants/tinkus-vijay-nagar-indore-87202/dineout">Dine Out</a>
        <a href="tel:09893378883">Call</a>
      </div>
    </footer>
  `
})
export class FooterSectionComponent {}
