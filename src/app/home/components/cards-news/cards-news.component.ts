import { Component, input, OnInit } from '@angular/core';
import {
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardContent,
  IonCardTitle,
} from '@ionic/angular/standalone';
import { Article } from 'src/app/interfaces/news.interface';

@Component({
  selector: 'app-cards-news',
  templateUrl: './cards-news.component.html',
  styleUrls: ['./cards-news.component.scss'],
  imports: [
    IonCardTitle,
    IonCardContent,
    IonCardSubtitle,
    IonCardHeader,
    IonCard,
  ],
})
export class CardsNewsComponent implements OnInit {
  newLetter = input<Article>();
  constructor() {}

  ngOnInit() {}
}
