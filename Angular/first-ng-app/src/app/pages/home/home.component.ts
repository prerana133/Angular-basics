import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  withoutSignal="This string render without signal";
  withSignal=signal("This string render with signal");

  messsageTyped(){
    console.log("Key Pressed")
    
  }

  whatKeyPressed(event:KeyboardEvent){
    console.log(event.key)
  }
}
