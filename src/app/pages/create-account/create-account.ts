import { Router } from '@angular/router';
import { UserService } from './../../services/user.service';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-account',
  imports: [ReactiveFormsModule],
  templateUrl: './create-account.html',
  styleUrl: './create-account.css',
})
export class CreateAccount {
  accountForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required])
  });

	constructor(private UserService: UserService , private router : Router) {}
	// create account function
	createAccount() {
		this.UserService.addUser(this.accountForm.value.name);
		this.router.navigateByUrl('');	 
	}
}
