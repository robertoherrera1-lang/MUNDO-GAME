import { Injectable } from '@angular/core';
import { HttpClient,HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game.model';
import { AppSettingsService } from './settings.service';
@Injectable({providedIn:'root'}) export class GameApiService {
constructor(private http:HttpClient,private settings:AppSettingsService){}
searchGames(q=''):Observable<Game[]>{return this.http.get<Game[]>(this.settings.apiUrl+'/api/games',{params:new HttpParams().set('q',q.trim())});}
}