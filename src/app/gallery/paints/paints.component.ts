// Desenvolupat per [Eric] - [13/12/2025]
import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

interface Painting {
  id: number;
  title: string;
  image: string;
  hovered: boolean;
}

@Component({
  selector: 'app-paints',
  standalone: true,
  imports: [NgClass],
  templateUrl: './paints.component.html',
  styleUrl: './paints.component.css'
})
export class PaintsComponent {
  paintings: Painting[] = [
    {
      id: 1,
      title: 'Tierra',
      image: 'https://picsum.photos/id/287/250/250',
      hovered: false
    },
    {
      id: 2,
      title: 'Agua',
      image: 'https://picsum.photos/id/147/250/250',
      hovered: false
    },
    {
      id: 3,
      title: 'Cielo',
      image: 'https://picsum.photos/id/222/250/250',
      hovered: false
    }
  ];

  onPaintingMouseEnter(painting: Painting) {
    painting.hovered = true;
  }

  onPaintingMouseLeave(painting: Painting) {
    painting.hovered = false;
  }
}
