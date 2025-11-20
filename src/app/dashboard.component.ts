import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'dashboard',
  standalone: true,
  imports:[CommonModule],
  template: `
    <table border="1" cellpadding="5">
      <tr><th>Country</th><th>State</th><th>District</th><th>Action</th></tr>
      <tr *ngFor="let item of data">
        <td>{{item.countryName}}</td>
        <td>{{item.stateName}}</td>
        <td>{{item.districtName}}</td>
        <td><button (click)="edit(item)">Edit</button></td>
      </tr>
    </table>
  `
})
export class DashboardComponent {
  @Output() editItem = new EventEmitter<any>();

  data = [
    { id: 1, countryId:1, countryName:"India", stateId:10, stateName:"UP", districtId:100, districtName:"Ghaziabad" },
    { id: 2, countryId:2, countryName:"USA", stateId:20, stateName:"Texas", districtId:200, districtName:"Houston" }
  ];

  edit(item:any){
    this.editItem.emit(item);
  }
}
