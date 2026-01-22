// Desenvolupat per [Eric] - [13/12/2025]
import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { GalleryComponent } from './gallery/gallery.component';
import { ArtistsComponent } from './gallery/artists/artists.component';
import { PaintsComponent } from './gallery/paints/paints.component';
import { ContactsComponent } from './contacts/contacts.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: HomeComponent
  },
  {
    path: 'gallery',
    component: GalleryComponent,
    children: [
      {
        path: 'artists',
        component: ArtistsComponent
      },
      {
        path: 'paints',
        component: PaintsComponent
      }
    ]
  },
  {
    path: 'contacts',
    component: ContactsComponent
  }
];
