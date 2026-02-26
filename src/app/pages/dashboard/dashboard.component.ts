import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ShopownerService, ShopOwner } from '../../services/shopowner.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  ownerName = '';
  count = 0;
  dashboard: any = null;

  email = '';
  searchResult: ShopOwner | null = null;
  msg = '';

  constructor(private api: ShopownerService, private router: Router) {}

  ngOnInit(): void {
    const saved = localStorage.getItem('shopowner');
    if (!saved) {
      this.router.navigateByUrl('/login');
      return;
    }
    const me = JSON.parse(saved);
    this.ownerName = me?.name ?? '';

    this.api.countOwners().subscribe({ next: (n) => (this.count = n) });
    this.api.getDashboard().subscribe({ next: (d) => (this.dashboard = d) });
  }

  search() {
    this.msg = '';
    this.searchResult = null;

    if (!this.email.trim()) {
      this.msg = 'Enter email to search';
      return;
    }

    this.api.searchByEmail(this.email.trim()).subscribe({
      next: (res: any) => {
        if (typeof res === 'string') {
          this.msg = res;
          return;
        }
        this.searchResult = res;
      },
      error: () => (this.msg = 'Search failed'),
    });
  }

  goManage() {
    this.router.navigateByUrl('/shopowners');
  }

  logout() {
    localStorage.removeItem('shopowner');
    this.router.navigateByUrl('/login');
  }
}
