import { Component, inject, OnInit } from '@angular/core';
import { NonNullableFormBuilder, FormControl, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import {  Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/Auth.service';
import { initFlowbite } from 'flowbite';



interface LoginForm {
  email: FormControl<string>;
  password: FormControl<string>;
}

@Component({
  selector: 'app-log-in',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './log-in.html',
  styles: ``
})
export class LogIn implements OnInit {
  private formBuilder = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    initFlowbite();// Espera 100ms
}

  form = this.formBuilder.group<LoginForm>({
    email: this.formBuilder.control('', {
      validators: [Validators.required, Validators.email]
    }),
    password: this.formBuilder.control('', {
      validators: [Validators.required, Validators.minLength(8)]
    })
  });

  
  
  

    async submit(){
    if (this.form.invalid) return;
    const {email, password} = this.form.getRawValue();
    this.auth.logIn(email, password).subscribe({
      next: (response) => {
        
        this.router.navigate(['']);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

}
