import { Component, OnInit, AfterViewInit } from '@angular/core';

declare var $: any;
declare var WOW: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit, AfterViewInit {
  ngOnInit(): void {}

  ngAfterViewInit(): void {
    new WOW().init();

    $('.header-carousel').owlCarousel({
      loop: true,
      autoplay: true,
      autoplayTimeout: 5000,
      items: 1,
      nav: true,
      navText: [
        '<i class="bi bi-chevron-left"></i>',
        '<i class="bi bi-chevron-right"></i>'
      ]
    });

    $('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 2000 });
  }
}