import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { BicyclesFormPage } from './bicycles-form.page';

const routes: Routes = [
  {
    path: '',
    component: BicyclesFormPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class BicyclesFormPageRoutingModule {}
