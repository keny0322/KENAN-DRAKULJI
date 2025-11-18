import { Component, ChangeDetectionStrategy, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { DataService } from '../../services/data.service';
import { Business } from '../../models/data.models';

@Component({
  selector: 'app-firme-usluge',
  templateUrl: './firme-usluge.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class FirmeUslugeComponent {
  private dataService = inject(DataService);

  searchControl = new FormControl('');
  activeTab = signal<'pretraga' | 'mapa'>('pretraga');
  selectedBusiness = signal<Business | null>(null);
  
  private allBusinesses = toSignal(this.dataService.getBusinesses(), { initialValue: [] });
  private searchTerm = toSignal(this.searchControl.valueChanges, { initialValue: '' });

  filteredBusinesses = computed(() => {
    const businesses = this.allBusinesses();
    const term = (this.searchTerm() || '').toLowerCase().trim();
    if (!term) {
      return businesses;
    }
    return businesses.filter(business => 
      business.name.toLowerCase().includes(term) || 
      business.category.toLowerCase().includes(term) ||
      business.address.toLowerCase().includes(term)
    );
  });

  selectTab(tab: 'pretraga' | 'mapa') {
    this.activeTab.set(tab);
  }

  selectBusiness(business: Business): void {
    this.selectedBusiness.set(business);
  }

  closeModal(): void {
    this.selectedBusiness.set(null);
  }
}