import { Component, input, output } from '@angular/core';
import { Food } from '../../models/food.model';

@Component({
  selector: 'app-food-card',
  imports: [],
  templateUrl: './food-card.html',
  styleUrl: './food-card.css',
})
export class FoodCard {
  food = input.required<Food>();
  cardClick = output<Food>();
}
