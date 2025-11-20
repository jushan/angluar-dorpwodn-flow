import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({ providedIn:'root' })
export class CountryService {

  countries = [
    {id:1,name:'India'}, {id:2,name:'USA'}
  ];

  states:any = {
    1:[{id:10,name:'UP'},{id:11,name:'Maharashtra'}],
    2:[{id:20,name:'Texas'},{id:21,name:'Florida'}]
  };

  districts:any = {
    10:[{id:100,name:'Ghaziabad'},{id:101,name:'Noida'}],
    11:[{id:110,name:'Mumbai'},{id:111,name:'Pune'}],
    20:[{id:200,name:'Houston'},{id:201,name:'Dallas'}],
    21:[{id:210,name:'Miami'},{id:211,name:'Orlando'}]
  };

  getCountries(){ return of(this.countries); }
  getStates(countryId:number){ return of(this.states[countryId] || []); }
  getDistricts(stateId:number){ return of(this.districts[stateId] || []); }
}
