import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-intro-loader',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intro-loader.component.html',
  styleUrls: ['./intro-loader.component.scss']
})
export class IntroLoaderComponent implements OnInit {
  @Output() complete = new EventEmitter<void>();
  fadeOut = false;

  ngOnInit() {
    setTimeout(() => {
      this.fadeOut = true;
      setTimeout(() => {
        this.complete.emit();
      }, 800);
    }, 2500);
  }
}
