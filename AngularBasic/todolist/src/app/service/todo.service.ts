import { Injectable } from '@angular/core';
import { Todo } from '../model.ts/todo.type';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  todoItems:Array<Todo>=[
    {id:1,title:"python",completed:true},
    {id:2,title:"java",completed:true},
    {id:3,title:"Angular",completed:false},
    {id:4,title:"React",completed:false},
  ]

addTodo(todo:Todo){
  this.todoItems.push(todo);
}
  constructor() { };}
