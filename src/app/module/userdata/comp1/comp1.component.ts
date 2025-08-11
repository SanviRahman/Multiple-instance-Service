import { Component } from '@angular/core';
import { DataserviceService } from 'src/app/services/dataservice.service';

@Component({
  selector: 'app-comp1',
  templateUrl: './comp1.component.html',
  styleUrls: ['./comp1.component.css'],
  providers:[DataserviceService]
})
export class Comp1Component {
  text: string = '';

  constructor(public service: DataserviceService) { }

  updateMessage() {
    this.service.setMessage(this.text);
  }
}
