import { Component, inject } from '@angular/core';
import { FoodStorage } from '../../services/food-storage';

@Component({
  selector: 'app-food-upload',
  imports: [],
  templateUrl: './food-upload.html',
  styleUrl: './food-upload.css',
})
export class FoodUpload {
  private store = inject(FoodStorage);

  onFilesSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        this.store.addFood(file.name.split('.')[0], reader.result as string);
      };
      reader.readAsDataURL(file);
    });

    input.value = '';
  }
}
