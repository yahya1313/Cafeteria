import { Injectable } from '@angular/core';
import {
  HttpRequest, HttpHandler, HttpEvent, HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private authService: AuthService) {}

  intercept(request: HttpRequest<unknown>,
            next: HttpHandler): Observable<HttpEvent<unknown>> {
    const credentials = this.authService.getCredentials();
    // Only attach credentials to OUR API, never to other websites.
    if (credentials && request.url.startsWith(environment.apiUrl + '/')) {
      request = request.clone({
        setHeaders: { Authorization: 'Basic ' + credentials }
      });
    }
    return next.handle(request);
  }
}
