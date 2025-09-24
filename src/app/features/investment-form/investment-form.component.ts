import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PortfolioService } from 'src/app/core/services/portfolio.service';

@Component({
  selector: 'app-investment-form',
  templateUrl: './investment-form.component.html',
  styleUrls: ['./investment-form.component.scss']
})
export class InvestmentFormComponent {
  investmentForm: FormGroup;
  today: string = '';
  submitted = false;

  constructor(private fb: FormBuilder, private portfolioService: PortfolioService, private router: Router) {
    this.today = new Date().toISOString().split('T')[0];
    this.investmentForm = this.fb.group({
      assetType: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(1)]],
      purchasePrice: [0, [Validators.required, Validators.min(1)]],
      date: ['', Validators.required]
    });
  }

  onSubmit() {
    this.submitted = true;
    if (this.investmentForm.valid) {
      this.portfolioService.addPortfolio(this.investmentForm.value);
      this.investmentForm.reset();
      alert('Investment added successfully!');
      this.router.navigate(['/dashboard']);
    }
  }

  showError(controlName: string): boolean {
    const control = this.investmentForm.get(controlName);
    return !!control && !control.valid && (control.touched || this.submitted);
  }
}
