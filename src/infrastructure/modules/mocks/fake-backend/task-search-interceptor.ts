import {HttpEvent, HttpHandler, HttpInterceptorFn, HttpRequest, HttpResponse} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {mergeMap, Observable, of} from 'rxjs';
import {IProduct} from '../../../../app/task-search/models/product';
import {environment} from '../../../../environment/enviroment';
import {productsMockData} from './task-search-mock-data';

/**
 * Represents an infrastructure of task search interceptor.
 */
@Injectable()
export class TaskSearchInterceptor {
  /**
   * @inheritDoc
   */
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<IProduct[]>> {
    const {url, method} = request;

    return of(null).pipe(mergeMap(handleRoute));

    function handleRoute() {
      if(url.match(`${environment.baseUrl}/api/products`) && method === 'GET') {
        return of(new HttpResponse({status: 200, body: productsMockData}));
      }

      return next.handle(request);
    }
  }
}
