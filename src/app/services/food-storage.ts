import { Injectable, signal } from '@angular/core';
import { Food } from '../models/food.model';

@Injectable({
    providedIn: 'root'
})
export class FoodStorage {
    foods = signal<Food[]>([]);
    selectedFood = signal<Food | null>(null);

    addFood(name: string, image: string) {
        const newFood: Food = { id: crypto.randomUUID(), name, image };
        this.foods.set([...this.foods(), newFood]);
    }

    selectFood(food: Food) {
        this.selectedFood.set(food);
    }

    closeViewer() {
        this.selectedFood.set(null);
    }
}