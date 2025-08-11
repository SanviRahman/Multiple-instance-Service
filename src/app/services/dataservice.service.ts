import { Injectable } from '@angular/core';

@Injectable()

export class DataserviceService {

  constructor() { }

  message: string = '';

  setMessage(msg: string) {
    this.message = msg;
  }

  getMessage(): string {
    return this.message;
  }
}
