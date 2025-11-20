import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CountryService } from './country.service';

@Component({
  selector: 'location-form',
  standalone: true,
  imports:[FormsModule, CommonModule],
  templateUrl:'./location-form.component.html'
})
export class LocationFormComponent implements OnInit {

  @Input() editData:any = null;
  @Output() back = new EventEmitter<void>();

  country:number = 0;
  state:number = 0;
  district:number = 0;

  countries:any[] = [];
  states:any[] = [];
  districts:any[] = [];

  constructor(private api:CountryService){}

  ngOnInit(){
    this.api.getCountries().subscribe(res=> this.countries=res );

    if(this.editData){
      this.country = this.editData.countryId;

      this.api.getStates(this.country).subscribe(res=>{
        this.states = res;
        this.state = this.editData.stateId;

        this.api.getDistricts(this.state).subscribe(res=>{
          this.districts = res;
          this.district = this.editData.districtId;
        });
      });
    }
  }

  onCountryChange(){
    this.api.getStates(this.country).subscribe(res=>{
      this.states = res;
      this.state = 0;
      this.districts = [];
      this.district = 0;
    });
  }

  onStateChange(){
    this.api.getDistricts(this.state).subscribe(res=>{
      this.districts = res;
      this.district = 0;
    });
  }

  save(){
    console.log({
      country:this.country,
      state:this.state,
      district:this.district
    });
    this.back.emit();
  }
}
