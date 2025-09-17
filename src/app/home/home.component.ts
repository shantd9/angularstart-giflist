import {Component, inject} from '@angular/core';
import {GifListComponent} from './ui/gif-list.component';
import {RedditService} from '../shared/data-access/reddit.service';
import {InfiniteScrollDirective} from 'ngx-infinite-scroll';
import {SearchBarComponent} from './ui/search-bar.component';

@Component({
  selector: 'app-home',
  template: `
    <app-search-bar [subredditFormControl]="redditService.subredditFormControl"></app-search-bar>
    <app-gif-list
      [gifs]="redditService.gifs()"
      infiniteScroll
      (scrolled)="redditService.pagination$.next(redditService.lastKnownGif())"
      class="grid-container"
    />
  `,
  imports: [
    GifListComponent, InfiniteScrollDirective, SearchBarComponent
  ]
})
export default class HomeComponent {
  redditService = inject(RedditService);
}
