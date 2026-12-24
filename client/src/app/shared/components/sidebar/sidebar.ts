import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth';
import { UserStateService } from '../../../core/services/user-state/user-state';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Sidebar implements OnInit {
  constructor(
    protected userState: UserStateService,
    protected authService: AuthService
  ) {}

  ngOnInit(): void {
    this.userState.loadProfile();
  }
}