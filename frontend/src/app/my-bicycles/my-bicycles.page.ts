import { Component, OnInit } from '@angular/core';
import { BicycleService } from '../services/bicycle-service';

@Component({
  selector: 'app-my-bicycles',
  templateUrl: './my-bicycles.page.html',
  styleUrls: ['./my-bicycles.page.scss'],
  standalone: false
})
export class MyBicyclesPage implements OnInit {

  bicycles: any = []

  constructor(private bicycleService: BicycleService) { }

  ngOnInit() {
    this.getAllBicycles()
  }

  getAllBicycles() {
    this.bicycleService.getAllBicycles().subscribe(data => {
      this.bicycles = data;
    })
  }

  deleteBicycle(bicycleId: number) {
    this.bicycleService.deleteBicycle(bicycleId).subscribe(data => {
      this.getAllBicycles()
    })
  }

  
}