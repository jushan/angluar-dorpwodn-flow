import { Component } from '@angular/core';
import { DashboardComponent } from './dashboard.component';
import { LocationFormComponent } from './location-form.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent, LocationFormComponent, CommonModule],
  template: `
    <h2>Location Dashboard</h2>

    <dashboard 
      *ngIf="!editing" 
      (editItem)="startEdit($event)">
    </dashboard>

    <location-form 
      *ngIf="editing" 
      [editData]="selectedItem" 
      (back)="stopEdit()">
    </location-form>
  `
})
export class AppComponent {
  editing = false;
  selectedItem: any = null;

  startEdit(item:any){
    this.selectedItem = item;
    this.editing = true;
  }

  stopEdit(){
    this.editing = false;
    this.selectedItem = null;
  }
}
