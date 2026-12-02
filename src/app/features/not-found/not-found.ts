import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Logo } from '../../shared/ui/logo/logo';

@Component({
  selector: 'app-not-found',
  imports: [Logo, RouterLink],
  templateUrl: './not-found.html',
})
export class NotFound {}
