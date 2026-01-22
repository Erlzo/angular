// Desenvolupat per [Eric] - [13/12/2025]
import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

interface Artist {
  id: number;
  name: string;
  image: string;
  hovered: boolean;
}

@Component({
  selector: 'app-artists',
  standalone: true,
  imports: [NgClass],
  templateUrl: './artists.component.html',
  styleUrl: './artists.component.css'
})
export class ArtistsComponent {
  artists: Artist[] = [
    {
      id: 1,
      name: 'Pablo Picasso',
      image: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Pablo_picasso_1.jpg',
      hovered: false
    },
    {
      id: 2,
      name: 'Vincent van Gogh',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg/250px-Vincent_van_Gogh_-_Self-Portrait_-_Google_Art_Project_%28454045%29.jpg',
      hovered: false
    },
    {
      id: 3,
      name: 'Frida Kahlo',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQLiI7O-xBwbWTOQ24k4BpKbXbM1gjD0n8zg&s',
      hovered: false
    }
  ];

  onArtistMouseEnter(artist: Artist) {
    artist.hovered = true;
  }

  onArtistMouseLeave(artist: Artist) {
    artist.hovered = false;
  }
}
