import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parking-emergency',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './parking-emergency.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ParkingEmergencyComponent {
  emergencyServices = [
    { name: 'Policija', phone: '122' },
    { name: 'Vatrogasci', phone: '123' },
    { name: 'Hitna Pomoć', phone: '124' },
    { name: 'Pomoć na Cesti (BIHAMK)', phone: '1282' },
  ];
}
