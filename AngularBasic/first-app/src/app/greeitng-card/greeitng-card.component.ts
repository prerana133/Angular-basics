import {Input,Output,EventEmitter, Component } from '@angular/core';

@Component({
  selector: 'app-greeitng-card',
  imports: [],
  templateUrl: './greeitng-card.component.html',
  styleUrl: './greeitng-card.component.css'
})
export class GreeitngCardComponent {
  @Input() name:string="";
  @Output() greetclicked= new EventEmitter<string>();
   handleclick(){
    this.greetclicked.emit(`hello,${this.name}!`)
   }
}
