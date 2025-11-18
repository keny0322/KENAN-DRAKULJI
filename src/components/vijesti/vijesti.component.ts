import { Component, ChangeDetectionStrategy, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService, NewsResponse } from '../../services/gemini.service';
import { NewsItem } from '../../models/data.models';

@Component({
  selector: 'app-vijesti',
  templateUrl: './vijesti.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
})
export class VijestiComponent implements OnInit {
  private geminiService = inject(GeminiService);
  
  newsItems = signal<NewsItem[]>([]);
  sources = signal<any[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  selectedNewsItem = signal<NewsItem | null>(null);

  ngOnInit(): void {
    this.loadNews();
  }

  async loadNews(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);
    try {
      const response = await this.geminiService.getLatestZenicaNews();
      if (response) {
        this.newsItems.set(response.news);
        this.sources.set(response.sources);
      }
    } catch (e) {
      this.error.set('Greška pri dohvatanju vijesti. Molimo pokušajte ponovo kasnije.');
      console.error(e);
    } finally {
      this.loading.set(false);
    }
  }

  shareNews(item: NewsItem): void {
    if (navigator.share) {
      navigator.share({
        title: item.title,
        text: item.summary,
        url: window.location.href, // In a real app, this would be the article's direct URL
      }).catch(error => console.log('Error sharing news', error));
    } else {
      alert('Funkcija dijeljenja nije podržana na vašem pretraživaču.');
    }
  }

  selectNewsItem(item: NewsItem): void {
    this.selectedNewsItem.set(item);
  }

  closeModal(): void {
    this.selectedNewsItem.set(null);
  }

  formatTimestamp(timestamp: number): string {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `upravo sada`;
    
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `prije ${minutes} ${minutes === 1 ? 'minutu' : 'minuta'}`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `prije ${hours} ${hours === 1 ? 'sat' : 'sati'}`;

    const days = Math.floor(hours / 24);
    if (days < 30) return `prije ${days} ${days === 1 ? 'dan' : 'dana'}`;

    const months = Math.floor(days / 30);
     if (months < 12) return `prije ${months} ${months === 1 ? 'mjesec' : 'mjeseci'}`;

    const years = Math.floor(days / 365);
    return `prije ${years} ${years === 1 ? 'godinu' : 'godina'}`;
  }
}