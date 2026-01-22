// Desenvolupat per [Eric] - [13/12/2025]
import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgClass],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  // Estado para hover de botones
  artistsHovered = false;
  paintsHovered = false;

  // Eventos de mouse
  onArtistsMouseEnter() {
    this.artistsHovered = true;
  }

  onArtistsMouseLeave() {
    this.artistsHovered = false;
  }

  onPaintsMouseEnter() {
    this.paintsHovered = true;
  }

  onPaintsMouseLeave() {
    this.paintsHovered = false;
  }
}
