import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SalesService, Sale } from '../../services/sales.service';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sales.component.html',
  styleUrls: ['./sales.component.css']
})
export class SalesComponent implements OnInit {
  sales: Sale[] = [];
  currentPage = 1;
  pageSize = 20;
  totalRecords = 0;
  totalPages = 0;

  constructor(private salesService: SalesService, private router: Router) {}

  ngOnInit(): void {
    this.loadSales();
  }

  loadSales(): void {
    this.salesService.getSalesPaginated(this.currentPage, this.pageSize).subscribe({
      next: (result) => {
        this.sales = result.sales;
        this.totalRecords = result.total;
        this.totalPages = Math.ceil(this.totalRecords / this.pageSize);
      }
    });
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.loadSales();
    }
  }

  goToLoadAudio(saleId: string): void {
    this.router.navigate(['/load-audio', saleId]);
  }
}