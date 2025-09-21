import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  studentdetails=[
    {name:"prerana",roll_number:1},
    {name:"rohini",roll_number:2},
    {name:"rekha",roll_number:3},
    {name:"pratiksha",roll_number:4},
    {name:"hema",roll_number:5}
  ];

newname='';
newroll='';
addstudents(){
  const trimedname=this.newname.trim();
  const rollnumber=Number(this.newroll)
  if(trimedname&&rollnumber){
    this.studentdetails.push({name:trimedname,roll_number:rollnumber});
    this.newname='';
    this.newroll='';
  }
}

}


