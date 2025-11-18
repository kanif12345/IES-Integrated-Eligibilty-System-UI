import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UserServiceService } from '../services/user-service.service';
import Swal from 'sweetalert2';

interface ApiResponse {
  message: string;
  status: boolean;
  [key: string]: any; // allow extra properties
}
@Component({
  selector: 'app-singinpage',
  templateUrl: './singinpage.component.html',
  styleUrls: ['./singinpage.component.css'],
})



export class SinginpageComponent {
  signupForm!: FormGroup;
  loginForm!: FormGroup;
  recoverForm!: FormGroup;
  updatePwdForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UserServiceService
  ) {}

  duplicateEmail = false;
  successMessage="";

  ngOnInit(): void {
    //  SIGNUP FORM (Matches Your HTML Fields)
    this.signupForm = this.fb.group({
      name: ['', Validators.required],
      userName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', Validators.required],
      dob: ['', Validators.required],
      phNo: ['', Validators.required],
      ssn: ['', Validators.required],
      userType: ['', Validators.required],
    });
    //  LOGIN FORM
    this.loginForm = this.fb.group({
      email: ['', Validators.required],
      pwd: ['', Validators.required],
    });

    // 🌟 RECOVER FORM
    this.recoverForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });

    // 🌟 UPDATE PASSWORD FORM
    this.updatePwdForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      oldPwd: ['', Validators.required],
      newPwd: ['', Validators.required],
    });
  }

  //  SIGNUP
onSignup() {
    if (this.signupForm.invalid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    this.duplicateEmail = false;
    this.successMessage = "";

    this.userService.signup(this.signupForm.value).subscribe({

      next: (res: ApiResponse) => {
        console.log("SIGNUP RESPONSE:", res);

        const msg = (res.message || "").toLowerCase();

       
        if (res.status === false && msg.includes("allready")) {
          this.duplicateEmail = true;
          this.signupForm.get("email")?.setErrors({ duplicate: true });
          Swal.fire({
          icon: 'error',
          title: 'Duplicate Email',
          text: 'This email is already registered!'
        });
        return;
        }

        if (res.status === true) {
         Swal.fire({
          icon: 'success',
          title: 'Signup Successful!',
          text: res.message || 'Your account has been created.',
          confirmButtonText: 'OK'
        });
      }

        console.log("Signup Success:", res);
      },

      error: (err) => {
        console.log("Signup Error:", err);
      }
    });
  }


  

  // ⭐ RECOVER PASSWORD
  onRecover() {
    const email = this.recoverForm.value.email;
    this.userService.recoverPassword(email).subscribe({
      next: (res) => console.log('Recover Success:', res),
      error: (err) => console.log('Recover Error:', err),
    });
  }

  //  UPDATE PASSWORD
  onUpdatePwd() {
    if (this.updatePwdForm.valid) {
      this.userService.updatePassword(this.updatePwdForm.value).subscribe({
        next: (res) => console.log('Password Updated:', res),
        error: (err) => console.log('Update Error:', err),
      });
    }
  }
}
