import { CommonModule } from '@angular/common';
import { Component, OnInit, inject, signal } from '@angular/core';
import { Post, PostsService } from '../services/posts.service';

@Component({
  selector: 'app-items',
  imports: [CommonModule],
  templateUrl: './items.component.html',
  styleUrl: './items.component.css',
})
export class ItemsComponent implements OnInit {
  private readonly postsService = inject(PostsService);

  posts = signal<Post[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  async ngOnInit(): Promise<void> {
    try {
      this.posts.set(await this.postsService.getPosts());
    } catch {
      this.errorMessage.set('Unable to load posts right now.');
    } finally {
      this.loading.set(false);
    }
  }
}
