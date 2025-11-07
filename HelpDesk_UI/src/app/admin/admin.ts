import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-admin',
  imports: [],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {
  adminForm:FormGroup;
  constructor()
  {
    this.adminForm = new FormGroup({
      adminName : new FormControl([Validators.required])
    });
  }
}
