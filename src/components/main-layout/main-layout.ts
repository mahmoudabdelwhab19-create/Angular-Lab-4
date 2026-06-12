import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NavBar } from '../nav-bar/nav-bar';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, NavBar , RouterLink],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {
  isDark = false

  toggleMode(){
    this.isDark =!this.isDark
  }
}
