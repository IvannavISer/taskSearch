import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {environment} from '../../../environment/enviroment';
import {IProduct} from '../models/product';
import {catchError, Observable, throwError} from 'rxjs';

/**
 * Provides requests for managing {@link IProduct}.
 */
@Injectable({
  providedIn: 'root',
})
export class TaskSearchRequests {
  constructor(
    private readonly _httpClient: HttpClient,
  ) {
    // NOTE: There is nothing to do.
  }

  /**
   * Provides api url.
   */
  private static API_URL: string = `${environment.baseUrl}/api`;

  /**
   * Gets products.
   */
  getProducts(): Observable<IProduct[]> {
    return this._httpClient.get<IProduct[]>(`${TaskSearchRequests.API_URL}/products`)
      .pipe(catchError(error => {
        return throwError(() => new Error(error.message));
      }));
  }
}
