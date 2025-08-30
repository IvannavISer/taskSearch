import {Component, DestroyRef, effect, inject, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TaskSearchRequests} from './services/task-search-requests';
import {IProduct} from './models/product';
import {map, switchMap, timer} from 'rxjs';

/**
 * Provides task search component.
 */
@Component({
  selector: 'app-task-search',
  imports: [CommonModule],
  templateUrl: './task-search.html',
  styleUrl: './task-search.scss',
  standalone: true,
})
export class TaskSearch {

  private _taskSearchRequests = inject(TaskSearchRequests);
  private destroyRef = inject(DestroyRef);
  nameProduct = signal<string>('');
  resultProducts = signal<IProduct[]>([])

  constructor() {
    effect(() => {
      this.baseFunction();
    });
  }

  private baseFunction() {
    const searchValue = this.nameProduct();
    const cleanValue = searchValue.trim().toLowerCase();
    if (cleanValue.length >= 3) {
      timer(1000).pipe(
        switchMap(() => this._taskSearchRequests.getProducts()),
        map(products => products.filter(product => product.productName
          .toLowerCase().includes(cleanValue) || product.productNumber.includes(cleanValue))
        )
      ).subscribe(this.resultProducts.set);
    }
  }


  // onInput($event: any) {
  //   const value = ($event.target as HTMLInputElement).value.trim().toLowerCase();
  //
  // }

}
