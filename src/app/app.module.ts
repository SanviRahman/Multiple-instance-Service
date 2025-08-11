import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { UserdataModule } from './module/userdata/userdata.module';
import { AdmindataModule } from './module/admindata/admindata.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    UserdataModule,
    AdmindataModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
