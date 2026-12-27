import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
@Injectable({providedIn:'root'}) export class AppSettingsService {
get apiUrl():string{return ApplicationSettings.getString('mg_api_url','http://10.0.2.2:3000');}
set apiUrl(v:string){ApplicationSettings.setString('mg_api_url',v.trim().replace(/\/$/,''));}
get username():string{return ApplicationSettings.getString('mg_username','Jugador');}
set username(v:string){ApplicationSettings.setString('mg_username',v.trim()||'Jugador');}
}