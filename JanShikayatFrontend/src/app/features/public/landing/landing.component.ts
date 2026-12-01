import { Component } from '@angular/core';
import { HeroComponent } from './sections/hero/hero.component';
import { TrackingComponent } from './sections/tracking/tracking.component';
import { WatermarkComponent } from '../../../shared/watermark/watermark.component';

/** Public home page of the portal (remaining sections kept identical to design). */
@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [
    HeroComponent,
    TrackingComponent,
    WatermarkComponent
  ],
  template: `
    <!-- Hero + tracking share the first screen on desktop; footer stays below the fold -->
    <div class="landing-fold">
      <app-hero></app-hero>
      <app-tracking></app-tracking>
    </div>

    <!-- Bihar Govt identity watermark: pinned to the viewport so it stays put while scrolling -->
    <div class="landing-watermark" aria-hidden="true">
      <app-watermark></app-watermark>
    </div>
  `,
  styles: `
    /* Desktop: hero + tracking fill exactly one viewport below the 100px header */
    @media (min-width: 992px) {
      .landing-fold {
        display: flex;
        flex-direction: column;
        min-height: calc(100vh - 100px);
        background: #ffffff;
      }
    }

    /* Above the sections (they paint opaque backgrounds) but below the sticky header; click-through */
    .landing-watermark {
      position: fixed;
      inset: 100px 0 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      z-index: 50;
      mix-blend-mode: multiply; /* tints the light backgrounds only, so text on top stays dark */
    }

    app-watermark {
      --wm-size: min(640px, calc(100vh - 140px), 130vw); /* 130vw keeps the width inside narrow phones */
      --wm-opacity: 0.95;
      --wm-image-opacity: 0.55;
      --wm-face-opacity: 0.75;
    }
  `
})
export class LandingComponent {}

