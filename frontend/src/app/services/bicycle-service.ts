import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BicycleService {
  constructor(private httpClient: HttpClient) { }

  endpoint: string = "http://localhost:8080/api/bicycles";

create(bicycle: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = new URLSearchParams();
    body.append("brand", bicycle.brand);
    body.append("model", bicycle.model);

    return this.httpClient.post(this.endpoint,
      body.toString(), { headers }
    )
  }
  getAllBicycles() {
    return this.httpClient.get(this.endpoint);
  }

  deleteBicycle(bicycleId: number){
    return this.httpClient.delete(`${this.endpoint}/${bicycleId}`);
  }

  put(bicycleId: number, bicycle: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = new URLSearchParams();
    body.append("brand", bicycle.brand);
    body.append("model", bicycle.model);

    return this.httpClient.put(`${this.endpoint}/${bicycleId}`,
      body.toString(), { headers }
    )
  }

  update(bicycleId: number, updates: any) {
    const headers = new HttpHeaders({
      'Content-Type': 'application/x-www-form-urlencoded'
    });

    const body = new URLSearchParams();
    if (updates.brand) body.append("brand", updates.brand);
    if (updates.model) body.append("model", updates.model);

    return this.httpClient.patch(`${this.endpoint}/${bicycleId}`,
      body.toString(), { headers }
    )
  }
}
