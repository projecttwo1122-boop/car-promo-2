import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService, LeadData } from '../services/api.service';

@Component({
  selector: 'app-lead-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './lead-form.component.html',
  styleUrls: ['./lead-form.component.scss']
})
export class LeadFormComponent {
  private apiService = inject(ApiService);

  formData: LeadData = {
    name: '',
    phone: '',
    messenger: '',
    budget: '',
    comment: ''
  };

  submitting = false;
  submitted = false;
  error = false;

  onSubmit() {
    if (!this.formData.name || !this.formData.phone) {
      return;
    }

    this.submitting = true;
    this.error = false;

    this.apiService.submitLead(this.formData).subscribe({
      next: () => {
        this.submitted = true;
        this.submitting = false;
        this.resetForm();
      },
      error: (error) => {
        console.error('Error submitting lead:', error);
        this.error = true;
        this.submitting = false;
      }
    });
  }

  resetForm() {
    setTimeout(() => {
      this.formData = {
        name: '',
        phone: '',
        messenger: '',
        budget: '',
        comment: ''
      };
      this.submitted = false;
    }, 3000);
  }
}





