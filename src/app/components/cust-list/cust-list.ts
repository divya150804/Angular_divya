import { Component, OnInit } from '@angular/core';
import { CustService } from '../../services/cust';
import { CustModel } from '../../models/cust.model';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cust-list',
  standalone: true, // Add this
  templateUrl: './cust-list.html',
  imports: [CommonModule, RouterModule] // Add this
})
export class CustListComponent implements OnInit {
  items: CustModel[] = [];
  loading = false;
  error?: string;

  constructor(public srv: CustService, public router: Router) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.srv.getAll().subscribe({
      next: data => { this.items = data; this.loading = false; },
      error: () => { this.error = 'Failed to load feedbacks'; this.loading = false; }
    });
  }

  edit(item: CustModel) {
    if (item.id != null) {
      this.router.navigate(['/feedbacks/edit', item.id]);
    }
  }

  delete(item: CustModel) {
    if (!item.id) return;
    if (!confirm('Delete this feedback?')) return;
    this.srv.delete(item.id).subscribe({
      next: () => this.load(),
      error: () => this.error = 'Delete failed'
    });
  }
}