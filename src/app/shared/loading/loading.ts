import { Component } from '@angular/core';
import { LoadingService } from '../../core/services/loading-service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-loading',
  imports: [AsyncPipe],
  templateUrl: './loading.html',
  styleUrl: './loading.scss',
})
export class Loading {

  loading$;
  constructor(
   private loadingService:LoadingService
 ){

   this.loading$ = this.loadingService.loading$
 }
}
