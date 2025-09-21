
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true, // Add this
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  imports: [RouterOutlet] // Add this
})
export class App {
  title = 'frontendAngular';
}