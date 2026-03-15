import { Component, AfterViewInit } from '@angular/core';
declare var WOW: any;

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html'
})
export class BlogComponent implements AfterViewInit {
  blogPosts = [
    { title: 'Which allows you to pay down insurance bills', excerpt: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { title: 'Leverage agile frameworks to provide robustness', excerpt: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' },
    { title: 'How to protect your family with life insurance', excerpt: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.' }
  ];

  ngAfterViewInit(): void { new WOW().init(); }
}