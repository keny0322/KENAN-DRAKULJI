import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-payment',
  standalone: true,
  templateUrl: './payment.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
})
export class PaymentComponent {
  paymentForm = new FormGroup({
    amount: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    purpose: new FormControl('', Validators.required),
  });

  submitPayment() {
    if (this.paymentForm.valid) {
      console.log('Simulating payment:', this.paymentForm.value);
      alert('Plaćanje je uspješno simulirano!');
      this.paymentForm.reset();
    }
  }

  scanQRCode() {
      // Placeholder for QR code scanning logic
      alert('Simulacija skeniranja QR koda: Iznos od 55.50 KM i svrha "Račun za vodu" su popunjeni.');
      this.paymentForm.setValue({
        amount: 55.50,
        purpose: 'Račun za vodu - 12/2024'
      });
  }
}