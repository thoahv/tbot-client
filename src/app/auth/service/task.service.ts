import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from 'environments/environment';
import { User } from 'app/auth/models';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TaskService {
  /**
   *
   * @param {HttpClient} _http
   */
  constructor(private _http: HttpClient) { }

  /**
   * Get all users
   */
  getAll(code, params: any = null) {
    return this._http.get<any>(`${environment.apiUrl}/merchant/task/${code}`, { params: params });
  }

  getAllTask(params: any = null) {
    return this._http.get<any>(`${environment.apiUrl}/task`, { params: params });
  }

  getCreateTask(data) {
    return this._http.post<any>(`${environment.apiUrl}/task/payment`, data);
  }

  updateTaskPayment(id, data) {
    return this._http.put<any>(`${environment.apiUrl}/task/payment/${id}`, data);
  }

  showPrice(data) {
    return this._http.post<any>(`${environment.apiUrl}/task/calculate-price`, data);
  }

  comfirmPayment(id, data) {
    return this._http.post<any>(`${environment.apiUrl}/task/payment/${id}/confirm`, data);
  }

  getTaskDetail(id) {
    return this._http.get<any>(`${environment.apiUrl}/task/${id}`);
  }

  getTaskDelete(id) {
    return this._http.delete<any>(`${environment.apiUrl}/task/payment/${id}`);
  }

  getAllService() {
    return this._http.get<any>(`${environment.apiUrl}/merchant/service`);
  }

  getAllLoan(params: any = null) {
    return this._http.get<any>(`${environment.apiUrl}/admin/task/loan-bank`, { params: params });
  }



}
