import {Component, DestroyRef, effect, inject, signal} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TaskSearchRequests} from './services/task-search-requests';
import {IProduct} from './models/product';
import {debounceTime, distinctUntilChanged, map, of, switchMap, timer} from 'rxjs';
import {takeUntilDestroyed} from '@angular/core/rxjs-interop';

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
      const searchValue = this.nameProduct();
      const cleanValue = searchValue.trim().toLowerCase();
      if (cleanValue.length >= 3) {
        of(cleanValue).pipe(
          debounceTime(1000),
          distinctUntilChanged(),
          switchMap(value =>
            this._taskSearchRequests.getProducts().pipe(
              map(data => data.filter(product =>
                product.productName.toLowerCase().includes(value) ||
                product.productNumber.includes(value)
              )),
              takeUntilDestroyed(this.destroyRef))
          )
        ).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
          this.resultProducts.set(data);
        })
      }
    });
  }


  // onInput($event: any) {
  //   const value = ($event.target as HTMLInputElement).value.trim().toLowerCase();
  //
  // }

}
