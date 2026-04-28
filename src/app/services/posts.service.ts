import { Injectable } from '@angular/core';

export interface Post {
  id: number;
  title: string;
  body: string;
}

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly apiUrl = 'https://jsonplaceholder.typicode.com/posts?_limit=10';
  private readonly englishContent: Array<Omit<Post, 'id'>> = [
    {
      title: 'Introduction to Angular',
      body: 'This post shows how a basic Angular application can present API data in a clear and simple layout.',
    },
    {
      title: 'Using a Public API',
      body: 'The application connects to a public endpoint and reads data that can be displayed as cards on the page.',
    },
    {
      title: 'Displaying Ten Items',
      body: 'Only the first ten records are used so the output stays compact, readable, and suitable for a lab experiment.',
    },
    {
      title: 'Fetch Method Example',
      body: 'The fetch function is used to request data and convert the server response into JSON for the component.',
    },
    {
      title: 'Component Based Design',
      body: 'Angular components keep the project organized by separating the root layout from the items list section.',
    },
    {
      title: 'Clean User Interface',
      body: 'A soft color palette and simple card design make the final page easier to read and more presentable.',
    },
    {
      title: 'Loading State Handling',
      body: 'The page shows a loading message while the request is in progress and updates automatically when data arrives.',
    },
    {
      title: 'Error Handling Support',
      body: 'If the API is slow or unavailable, the application falls back to local English content instead of staying stuck.',
    },
    {
      title: 'Standalone Angular Setup',
      body: 'This project uses Angular standalone components to keep the structure small and easy to understand.',
    },
    {
      title: 'Experiment Completed',
      body: 'The finished application demonstrates API fetching, list rendering, and basic styling in a simple Angular project.',
    },
  ];

  async getPosts(): Promise<Post[]> {
    try {
      const response = await fetch(this.apiUrl, {
        signal: AbortSignal.timeout(5000),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }

      const posts = (await response.json()) as Post[];
      return posts.slice(0, 10).map((post, index) => ({
        id: post.id,
        title: this.englishContent[index]?.title ?? `Sample Post ${post.id}`,
        body:
          this.englishContent[index]?.body ??
          'This is a simple English description for the fetched API item.',
      }));
    } catch {
      return this.englishContent.map((post, index) => ({
        id: index + 1,
        title: post.title,
        body: post.body,
      }));
    }
  }
}
