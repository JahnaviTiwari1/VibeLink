import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MyServiceService {
msg =''
  constructor() { }
  addMsg(m:string) {
   this.msg= m;
  }
  receiveMsg() {
    return this.msg;
  }
}
