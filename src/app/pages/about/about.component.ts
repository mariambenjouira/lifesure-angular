import { Component, AfterViewInit } from '@angular/core';
declare var WOW: any;
declare var $: any;

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html'
})
export class AboutComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    new WOW().init();
    $('[data-toggle="counter-up"]').counterUp({ delay: 10, time: 2000 });
  }
}