import { Component, AfterViewInit } from '@angular/core';

declare var WOW: any;

@Component({
  selector: 'app-service',
  templateUrl: './service.component.html'
})
export class ServiceComponent implements AfterViewInit {

  services = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Life Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    },
    {
      icon: 'fas fa-heartbeat',
      title: 'Health Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    },
    {
      icon: 'fas fa-home',
      title: 'Home Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    },
    {
      icon: 'fas fa-car',
      title: 'Car Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    },
    {
      icon: 'fas fa-briefcase',
      title: 'Business Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    },
    {
      icon: 'fas fa-plane',
      title: 'Travel Insurance',
      description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt debitis sint tempora corporis consequatur.'
    }
  ];

  ngAfterViewInit(): void {
    new WOW().init();
  }
}