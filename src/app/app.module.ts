import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule } from '@nativescript/angular';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';
import { AppComponent } from './app.component';
import { favoritesReducer } from './store/favorites.reducer';
@NgModule({declarations:[AppComponent],imports:[NativeScriptModule,HttpClientModule,FormsModule,StoreModule.forRoot({favorites:favoritesReducer})],bootstrap:[AppComponent],schemas:[NO_ERRORS_SCHEMA]})
export class AppModule {}