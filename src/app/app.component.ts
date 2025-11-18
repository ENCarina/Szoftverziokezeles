/*
* File: app.component.ts
* Author: Nagy Etelka
* Copyright: 2025, Nagy Etelka
* Group: Szoft II-E
* Date: 2025-11-18
* Github: https://github.com/ENCarina
* License: MIT
*/
import { Component } from '@angular/core';
import { VerkezComponent } from "./verkez/verkez.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [VerkezComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'szoftverziok';
}





