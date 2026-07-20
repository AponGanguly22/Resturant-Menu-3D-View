import { Component, inject } from '@angular/core';
import { FoodStorage } from '../../services/food-storage';
import { Router } from 'express';
import { FoodUpload } from '../../components/food-upload/food-upload';
import { FoodCard } from '../../components/food-card/food-card';
import { Food3dViewer } from '../../components/food3d-viewer/food3d-viewer';
import { Food } from '../../models/food.model';

@Component({
  selector: 'app-home',
  imports: [FoodUpload, FoodCard, Food3dViewer],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  store = inject(FoodStorage);

  onCardClick(food: Food) {
    this.store.selectFood(food);
  }

  close() {
    this.store.closeViewer();
  }
}
