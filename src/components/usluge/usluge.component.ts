import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-usluge',
  templateUrl: './usluge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterModule],
})
export class UslugeComponent {
    services = [
      { 
        title: 'Plaćanje Računa',
        description: 'Platite komunalne račune brzo i jednostavno.',
        link: '/payment',
        icon: 'currency-dollar'
      },
      { 
        title: 'Odvoz Smeća',
        description: 'Provjerite raspored odvoza komunalnog otpada.',
        link: '/waste-calendar',
        icon: 'trash'
      },
      { 
        title: 'Parking Sistem',
        description: 'Informacije o parking zonama i plaćanju.',
        link: '/parking-emergency',
        icon: 'clipboard-document-list'
      },
      { 
        title: 'Hitne Službe',
        description: 'Pronađite važne brojeve telefona za hitne slučajeve.',
        link: '/parking-emergency',
        icon: 'phone-arrow-up-right'
      },
    ];
}
