import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { GreetingComponent } from "./greeting/greeting.component";
import { GreeitngCardComponent } from './greeitng-card/greeitng-card.component';

@Component({
  selector: 'app-root',
  imports: [GreetingComponent,GreeitngCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  onGreet(message:string){
    alert(message)
  }
  // title = 'first-app';
}
