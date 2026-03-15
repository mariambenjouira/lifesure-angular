import { Component, AfterViewInit } from '@angular/core';
declare var WOW: any;

@Component({
  selector: 'app-team',
  templateUrl: './team.component.html'
})
export class TeamComponent implements AfterViewInit {
  teamMembers = [
    { name: 'David James', role: 'Insurance Agent' },
    { name: 'Sarah Connor', role: 'Financial Advisor' },
    { name: 'John Smith', role: 'Risk Analyst' },
    { name: 'Emma Wilson', role: 'Claims Manager' }
  ];

  ngAfterViewInit(): void { new WOW().init(); }
}