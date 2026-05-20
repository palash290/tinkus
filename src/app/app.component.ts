import { AfterViewInit, Component } from '@angular/core';
import { AboutSectionComponent } from './components/about-section.component';
import { ExperienceSectionComponent } from './components/experience-section.component';
import { FooterSectionComponent } from './components/footer-section.component';
import { HeroSectionComponent } from './components/hero-section.component';
import { LocationSectionComponent } from './components/location-section.component';
import { MarqueeSectionComponent } from './components/marquee-section.component';
import { MenuSectionComponent } from './components/menu-section.component';
import { NavBarComponent } from './components/nav-bar.component';
import { OutletsSectionComponent } from './components/outlets-section.component';
import { ReviewsSectionComponent } from './components/reviews-section.component';

declare const gsap: any;
declare const ScrollTrigger: any;
declare const THREE: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavBarComponent,
    HeroSectionComponent,
    MarqueeSectionComponent,
    AboutSectionComponent,
    MenuSectionComponent,
    ExperienceSectionComponent,
    ReviewsSectionComponent,
    LocationSectionComponent,
    OutletsSectionComponent,
    FooterSectionComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    this.initCursor();
    this.initHeroThree();
    this.initAboutThree();
    this.initLocationThree();
    this.initGsap();
    this.initNavOnScroll();
  }

  private initCursor(): void {
    const cursorDot = document.getElementById('cursor-dot');
    const cursorRing = document.getElementById('cursor-ring');
    const trailCanvas = document.getElementById('cursor-trail-canvas') as HTMLCanvasElement | null;
    if (!cursorDot || !cursorRing || !trailCanvas) return;
    const tCtx = trailCanvas.getContext('2d');
    if (!tCtx) return;

    const resize = () => {
      trailCanvas.width = window.innerWidth;
      trailCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    const trailPts: { x: number; y: number; life: number; size: number }[] = [];
    const maxTrail = 28;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      trailPts.push({ x: mx, y: my, life: 1, size: 5 + Math.random() * 4 });
      if (trailPts.length > maxTrail) trailPts.shift();
    });

    document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
    document.addEventListener('mouseup', () => document.body.classList.remove('cursor-click'));

    document.querySelectorAll('a, button, .menu-card, .exp-card, .review-card').forEach((el) => {
      el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });

    document.addEventListener('click', (e) => {
      const ripple = document.createElement('div');
      ripple.style.cssText =
        'position:fixed;pointer-events:none;z-index:9997;border-radius:50%;border:2px solid #E8640A;width:10px;height:10px;' +
        `left:${e.clientX}px;top:${e.clientY}px;transform:translate(-50%,-50%);opacity:1;`;
      document.body.appendChild(ripple);
      gsap.to(ripple, {
        width: 80,
        height: 80,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        onComplete: () => ripple.remove()
      });
    });

    const animateCursor = () => {
      requestAnimationFrame(animateCursor);
      gsap.set(cursorDot, { x: mx, y: my });
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      gsap.set(cursorRing, { x: rx, y: ry });
      tCtx.clearRect(0, 0, trailCanvas.width, trailCanvas.height);
      for (let i = trailPts.length - 1; i >= 0; i -= 1) {
        const p = trailPts[i];
        p.life -= 0.055;
        if (p.life <= 0) {
          trailPts.splice(i, 1);
          continue;
        }
        const alpha = p.life * 0.4;
        const ratio = i / trailPts.length;
        tCtx.beginPath();
        tCtx.arc(p.x, p.y, p.size * p.life * ratio, 0, Math.PI * 2);
        tCtx.fillStyle = `rgba(232,100,10,${alpha})`;
        tCtx.fill();
      }
    };
    animateCursor();
  }

  private initHeroThree(): void {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas || !THREE) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;
    const geo = new THREE.BufferGeometry();
    const count = 180;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (Math.random() - 0.5) * 22;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ color: 0xE8640A, size: 0.12, transparent: true, opacity: 0.35, sizeAttenuation: true })
    );
    scene.add(particles);
    const clock = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      particles.rotation.y = t * 0.04;
      particles.rotation.x = t * 0.02;
      renderer.render(scene, camera);
    };
    animate();
  }

  private initAboutThree(): void {
    const canvas = document.getElementById('about-canvas');
    if (!canvas || !THREE) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 50);
    camera.position.z = 6;
    const icoGeo = new THREE.IcosahedronGeometry(1.4, 0);
    const wf = new THREE.LineSegments(new THREE.WireframeGeometry(icoGeo), new THREE.LineBasicMaterial({ color: 0xE8640A, transparent: true, opacity: 0.6 }));
    scene.add(wf);
    const resize = () => {
      const w = (canvas as HTMLElement).clientWidth;
      const h = (canvas as HTMLElement).clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    const clk = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      const t = clk.getElapsedTime();
      wf.rotation.x = t * 0.3;
      wf.rotation.y = t * 0.4;
      renderer.render(scene, camera);
    };
    animate();
  }

  private initLocationThree(): void {
    const canvas = document.getElementById('location-canvas');
    if (!canvas || !THREE) return;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
    camera.position.set(0, 8, 12);
    camera.lookAt(0, 0, 0);
    const grid = new THREE.GridHelper(20, 20, 0xE8640A, 0x3a2e1f);
    scene.add(grid);
    const marker = new THREE.Mesh(new THREE.CylinderGeometry(0, 0.3, 0.8, 4), new THREE.MeshBasicMaterial({ color: 0xE8640A }));
    marker.position.y = 0.4;
    scene.add(marker);
    const resize = () => {
      const w = (canvas as HTMLElement).clientWidth;
      const h = (canvas as HTMLElement).clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    new ResizeObserver(resize).observe(canvas);
    resize();
    const clk = new THREE.Clock();
    const animate = () => {
      requestAnimationFrame(animate);
      marker.rotation.y = clk.getElapsedTime();
      renderer.render(scene, camera);
    };
    animate();
  }

  private initGsap(): void {
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    gsap.timeline({ delay: 0.3 })
      .to('.hero-eyebrow', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      .to('.hero-title', { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' }, '-=.4')
      .to('.hero-sub', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=.5')
      .to('.hero-btns', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=.4')
      .to('.hero-badge', { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.5)' }, '-=.4')
      .to('.hero-scroll', { opacity: 1, duration: 0.5 }, '-=.2');

    document.querySelectorAll('.reveal').forEach((el) => {
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
      });
    });

    document.querySelectorAll('.section-title').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 85%' }
      });
    });

    ScrollTrigger.create({
      trigger: '#menu',
      start: 'top 70%',
      onEnter: () => {
        gsap.from('.menu-card', { opacity: 0, y: 30, stagger: 0.07, duration: 0.5, ease: 'power2.out' });
      }
    });

    ScrollTrigger.create({
      trigger: '#experience',
      start: 'top 70%',
      onEnter: () => {
        gsap.from('.exp-card', { opacity: 0, scale: 0.94, stagger: 0.1, duration: 0.6, ease: 'back.out(1.4)' });
      }
    });

    ScrollTrigger.create({
      trigger: '#reviews',
      start: 'top 70%',
      onEnter: () => {
        gsap.from('.review-card', { opacity: 0, x: 40, stagger: 0.1, duration: 0.6, ease: 'power2.out' });
      }
    });

    ScrollTrigger.create({
      trigger: '.about-stats',
      start: 'top 80%',
      onEnter: () => {
        gsap.from('.stat-num', { opacity: 0, y: 20, stagger: 0.15, duration: 0.6, ease: 'power2.out' });
      }
    });

    ScrollTrigger.refresh();
  }

  private initNavOnScroll(): void {
    const nav = document.querySelector('nav') as HTMLElement | null;
    if (!nav) return;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 80) {
        nav.style.background = 'rgba(245,240,232,0.92)';
        nav.style.backdropFilter = 'blur(12px)';
        nav.style.boxShadow = '0 1px 20px rgba(0,0,0,0.06)';
      } else {
        nav.style.background = 'transparent';
        nav.style.backdropFilter = 'none';
        nav.style.boxShadow = 'none';
      }
    });
  }
}
