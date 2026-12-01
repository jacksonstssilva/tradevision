import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Loading } from "../../shared/loading/loading";
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Loading, RouterLink, RouterLinkActive],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout {}
