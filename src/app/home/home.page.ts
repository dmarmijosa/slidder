import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { IonHeader, IonContent } from '@ionic/angular/standalone';
import { register } from 'swiper/element/bundle';
import { CardsNewsComponent } from './components/cards-news/cards-news.component';
import { NewsServices } from '../services/news-services';
import { Article } from '../interfaces/news.interface';

register();
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonContent, CardsNewsComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class HomePage {
  private readonly newsService = inject(NewsServices);
  newsTopLetters = signal<Article[]>([]);

  readonly swiper = viewChild<ElementRef>('swiper');

  ionViewDidEnter() {
    const el = this.swiper()?.nativeElement as
      | { initialize?: () => void }
      | undefined;
    el?.initialize?.();
  }

  constructor() {
    this.newsService.getTopNewsLetters().subscribe((resp: Article[]) => {
      this.newsTopLetters.set(resp);
    });
  }
}
