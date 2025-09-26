import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BicyclesFormPageRoutingModule } from './bicycles-form-routing.module';

import { BicyclesFormPage } from './bicycles-form.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BicyclesFormPageRoutingModule, 
    ReactiveFormsModule
  ],
  declarations: [BicyclesFormPage]
})
export class BicyclesFormPageModule {}
