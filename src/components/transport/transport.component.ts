import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-transport',
  templateUrl: './transport.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class TransportComponent {
  private dataService = inject(DataService);

  activeTab = signal<'taksi' | 'autobus'>('taksi');
  
  taksiSluzbe = toSignal(this.dataService.getTaxiSluzbe(), { initialValue: [] });
  autobuskeLinije = toSignal(this.dataService.getAutobuskeLinije(), { initialValue: [] });

  selectTab(tab: 'taksi' | 'autobus') {
    this.activeTab.set(tab);
  }
}
