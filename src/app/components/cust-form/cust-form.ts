import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CustService } from '../../services/cust';
import { CustModel } from '../../models/cust.model';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cust-form',
  standalone: true, // Add this
  templateUrl: './cust-form.html',
  imports: [ReactiveFormsModule, CommonModule] // Add this
})
export class CustFormComponent implements OnInit {
  form!: FormGroup;
  submittedCust?: CustModel;
  editingId?: number;
  loading = false;
  errorMsg?: string;

  constructor(
    private fb: FormBuilder,
    private srv: CustService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      feedback: ['', [Validators.required, Validators.minLength(5)]],
      rating: [null]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editingId = +id;
      this.loading = true;
      this.srv.get(this.editingId).subscribe({
        next: v => {
          this.form.patchValue(v);
          this.loading = false;
        },
        error: err => {
          this.errorMsg = 'Failed to load feedback for edit';
          this.loading = false;
        }
      });
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload: CustModel = this.form.value;

    if (this.editingId) {
      this.srv.update(this.editingId, payload).subscribe({
        next: saved => {
          this.submittedCust = saved;
          // optionally navigate back to list:
          // this.router.navigate(['/feedbacks']);
        },
        error: () => this.errorMsg = 'Update failed'
      });
    } else {
      this.srv.create(payload).subscribe({
        next: saved => {
          this.submittedCust = saved;
          this.form.reset();
        },
        error: () => this.errorMsg = 'Create failed'
      });
    }
  }

  cancel() {
    this.router.navigate(['/feedbacks']);
  }
}