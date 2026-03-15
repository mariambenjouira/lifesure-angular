import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  contactForm = { name: '', email: '', phone: '', subject: '', message: '' };

  onSubmit(): void {
    console.log('Form submitted:', this.contactForm);
    alert('Message envoyé avec succès !');
    this.contactForm = { name: '', email: '', phone: '', subject: '', message: '' };
  }
}