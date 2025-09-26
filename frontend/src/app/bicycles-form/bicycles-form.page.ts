import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BicycleService } from '../services/bicycle-service';

@Component({
  selector: 'app-bicycles-form',
  templateUrl: './bicycles-form.page.html',
  styleUrls: ['./bicycles-form.page.scss'],
  standalone: false
})
export class BicyclesFormPage implements OnInit {

  bicycleForm: FormGroup;
  isEditing: boolean = false;
  bicycleId: number | null = null;

  constructor(
    public formBuilder: FormBuilder,
    private bicycleService: BicycleService,
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.bicycleForm = this.formBuilder.group({
      brand: ['', Validators.compose([Validators.required])],
      model: ['', Validators.compose([Validators.required])]
    });
  }

  ngOnInit() {
    // Verificar si estamos editando una bicicleta existente
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditing = true;
        this.bicycleId = +id;
        this.loadBicycleData(this.bicycleId);
      } else {
        this.isEditing = false;
        this.bicycleId = null;
      }
    });
  }

  loadBicycleData(id: number) {
    this.bicycleService.getAllBicycles().subscribe((bicycles: any) => {
      // Asumiendo que la API devuelve un array de bicicletas
      const bicycle = Array.isArray(bicycles) 
        ? bicycles.find((b: any) => b.id === id)
        : bicycles;
      
      if (bicycle) {
        this.bicycleForm.patchValue({
          brand: bicycle.brand,
          model: bicycle.model
        });
      }
    });
  }

  createBicycle() {
    if (this.bicycleForm.valid) {
      console.log('Formulario válido', this.bicycleForm.value);
      this.bicycleService.create(this.bicycleForm.value).subscribe(response => {
        this.router.navigateByUrl("/my-bicycles");
      });
    } else {
      console.log("Formulario no válido");
    }
  }

  updateBicycle() {
    if (this.bicycleForm.valid && this.bicycleId) {
      console.log('Actualizando bicicleta', this.bicycleForm.value);
      this.bicycleService.put(this.bicycleId, this.bicycleForm.value).subscribe(response => {
        this.router.navigateByUrl("/my-bicycles");
      });
    } else {
      console.log("Formulario no válido o ID no disponible");
    }
  }

  onSubmit() {
    if (this.isEditing) {
      this.updateBicycle();
    } else {
      this.createBicycle();
    }
  }

  getFormControl(field: string) {
    return this.bicycleForm.get(field);
  }

  getSubmitButtonText(): string {
    return this.isEditing ? 'Actualizar Bicicleta' : 'Crear Bicicleta';
  }
}