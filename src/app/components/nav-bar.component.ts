import { Component } from '@angular/core';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  template: `
    <nav>
      <a href="#" class="nav-logo">Tinku's</a>
      <ul class="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#experience">Experience</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#outlets">Outlets</a></li>
        <li><a href="#location" class="nav-cta">Visit Us</a></li>
      </ul>
    </nav>
  `
})
export class NavBarComponent {}
