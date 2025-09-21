import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoComponent } from './component/todo/todo.component';
import { Todo } from './model.ts/todo.type';
import { TodoService } from './service/todo.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,TodoComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
todoItems=signal<Array<Todo>>([]);
todoService=inject(TodoService)
ngOnInit():void{
  this.todoItems.set(this.todoService.todoItems)
}
title=signal("");
addFromSubmit(){
  console.log(this.title())
}
}
  