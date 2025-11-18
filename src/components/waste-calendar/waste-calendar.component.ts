import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-waste-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './waste-calendar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WasteCalendarComponent {
  private dataService = inject(DataService);
  schedules = toSignal(this.dataService.getWasteSchedules(), { initialValue: [] });
}
