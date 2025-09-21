import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-todo',
  imports: [],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css'
})
export class TodoComponent {
  name="Angular";
  name2=signal("Angular");
  
  changeName(){
    if(this.name==="Angular"){
          this.name="React"
      }
      else if(this.name==="React"){
          this.name="Angular"
      }
    }
  changeNameUsingSignal(){
    if(this.name2()==="Angular"){
      this.name2.set("React")
    }
    else if(this.name2()==="React"){
      this.name2.set("Angular")
    }
  }
}

