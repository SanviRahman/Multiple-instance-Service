import { Component } from '@angular/core';
import { DataserviceService } from 'src/app/services/dataservice.service';

@Component({
  selector: 'app-comp2',
  templateUrl: './comp2.component.html',
  styleUrls: ['./comp2.component.css'],
  providers:[DataserviceService]
})
export class Comp2Component {
  text: string = '';

  constructor(public service: DataserviceService) { }

  updateMessage() {
    this.service.setMessage(this.text);
  }
}
