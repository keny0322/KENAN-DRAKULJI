import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup } from '@angular/forms';
import { DataService } from '../../services/data.service';
import { GeminiService, PostAnalysis } from '../../services/gemini.service';
import { Post } from '../../models/data.models';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs/operators';

interface MockUser {
  name: string;
  avatar: string;
}

@Component({
  selector: 'app-kvart',
  templateUrl: './kvart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class KvartComponent {
  private dataService = inject(DataService);
  private geminiService = inject(GeminiService);

  posts = signal<Post[]>([]);
  analysisResult = signal<PostAnalysis | null>(null);
  isAnalyzing = signal(false);

  postForm = new FormGroup({
    content: new FormControl(''),
  });

  private textChange$ = new Subject<string>();

  private mockUsers: Record<string, MockUser> = {
    'user1': { name: 'Ana Anić', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
    'user2': { name: 'Marko Marković', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
    'currentUser': { name: 'Vi', avatar: 'https://i.pravatar.cc/150?u=current_user' }
  };

  constructor() {
    // Fetch initial posts
    this.dataService.getPosts().subscribe(data => this.posts.set(data));
    
    // Setup real-time analysis with debouncing
    this.textChange$.pipe(
      debounceTime(700),
      distinctUntilChanged(),
      tap(() => {
        if (this.postForm.get('content')?.value?.trim()) {
           this.isAnalyzing.set(true);
           this.analysisResult.set(null);
        } else {
           this.isAnalyzing.set(false);
           this.analysisResult.set(null);
        }
      }),
      switchMap(text => this.geminiService.analyzePost(text))
    ).subscribe(result => {
      this.analysisResult.set(result);
      this.isAnalyzing.set(false);
    });
  }

  onTextChange(event: Event) {
    const value = (event.target as HTMLTextAreaElement).value;
    this.textChange$.next(value);
  }

  addPost() {
    const contentValue = this.postForm.get('content')?.value;
    if (contentValue) {
      const newPost: Post = {
        id: new Date().getTime().toString(),
        userId: 'currentUser',
        neighborhood: 'Vaš Kvart',
        content: contentValue,
        timestamp: Date.now()
      };
      this.posts.update(currentPosts => [newPost, ...currentPosts]);
      this.postForm.reset();
      this.analysisResult.set(null);
    }
  }

  getSentimentColor(sentiment: string | undefined): string {
    if (!sentiment) return 'gray';
    switch (sentiment) {
      case 'Pozitivan': return 'green';
      case 'Negativan': return 'red';
      case 'Neutralan': return 'blue';
      default: return 'gray';
    }
  }

  getUser(userId: string): MockUser {
    return this.mockUsers[userId] || { name: 'Nepoznat korisnik', avatar: 'https://i.pravatar.cc/150' };
  }

  formatTimestamp(timestamp: number): string {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `prije ${seconds} sekundi`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `prije ${minutes} minuta`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `prije ${hours} sati`;
    const days = Math.floor(hours / 24);
    return `prije ${days} dana`;
  }
}
