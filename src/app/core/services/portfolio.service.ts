import { Injectable } from '@angular/core';
import { Portfolio } from './portfolio.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private portfolios: Portfolio[] = [
    { id: 1, assetType: 'Stock', quantity: 10, purchasePrice: 150, date: new Date('2025-01-10') },
    { id: 2, assetType: 'Mutual Fund', quantity: 50, purchasePrice: 100, date: new Date('2025-02-20') },
  ];
  private storageKey = 'portfolios';
  private storedData = localStorage.getItem(this.storageKey);
  private initialData: Portfolio[] = this.storedData ? JSON.parse(this.storedData) : this.portfolios;
  private portfoliosSubject = new BehaviorSubject<Portfolio[]>(this.initialData);

  getPortfolios(): Observable<Portfolio[]> {
    return this.portfoliosSubject.asObservable();
  }

  addPortfolio(portfolio: Portfolio) {
    localStorage.clear();
    this.portfolios.push(portfolio);
    localStorage.setItem(this.storageKey, JSON.stringify(this.portfolios));
  }

  // removePortfolio(id: number) {
  //   const updatedPortfolios = this.portfoliosSubject.getValue().filter(p => p.id !== id);
  //   this.portfoliosSubject.next(updatedPortfolios);
  //   localStorage.setItem(this.storageKey, JSON.stringify(updatedPortfolios));
  // }
}
