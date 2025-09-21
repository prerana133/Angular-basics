import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  showmesage=false

  togglemessage(){
    this.showmesage=!this.showmesage
  }

  paragraph=true
  displayparagraph(){
    this.paragraph=!this.paragraph;
  
  } 

   request=""

}
