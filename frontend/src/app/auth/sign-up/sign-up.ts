import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, FormControl, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../core/services/Auth.service';


interface LoginForm {
  email: FormControl<string>;
  password: FormControl<string>;
}


@Component({
  selector: 'app-sign-up',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './sign-up.html',
  styles: ``
})
export class SignUp {
  private formBuilder = inject(NonNullableFormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);



  form = this.formBuilder.group<LoginForm>({
    email: this.formBuilder.control('', {
      validators: [Validators.required, Validators.email]
    }),
    password: this.formBuilder.control('', {
      validators: [Validators.required, Validators.minLength(8)]
    })
  });

  
  
  

    submit(){
    if (this.form.invalid) return;
    const {email, password} = this.form.getRawValue();
    this.auth.signUp(email, password).subscribe({
      next: (response) => {
        this.router.navigate(['']);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }

}

