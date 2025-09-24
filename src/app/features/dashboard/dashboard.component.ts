import { Component, OnInit, ElementRef } from '@angular/core';
import * as d3 from 'd3';
import { PortfolioService } from 'src/app/core/services/portfolio.service';
import { Portfolio } from 'src/app/core/services/portfolio.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  portfolios: Portfolio[] = [];

  constructor(private portfolioService: PortfolioService, private el: ElementRef) { }

  ngOnInit(): void {
    this.portfolioService.getPortfolios().subscribe(data => {
      this.portfolios = data;
      this.createChart();
    });
  }

  createChart() {
    const element = this.el.nativeElement.querySelector('#chart');
    d3.select(element).selectAll('*').remove();

    const width = 1000;
    const height = 500;
    const margin = { top: 20, right: 20, bottom: 50, left: 40 };

    const svg = d3.select(element)
      .append('svg')
      .attr('width', width)
      .attr('height', height);

    const data = this.portfolios.map(p => ({ name: p.assetType, value: p.quantity * p.purchasePrice }));

    const x = d3.scaleBand()
      .range([margin.left, width - margin.right])
      .domain(data.map(d => d.name))
      .padding(0.2);

    const y = d3.scaleLinear()
      .range([height - margin.bottom, margin.top])
      .domain([0, d3.max(data, d => d.value)!]);

    // Bars
    svg.selectAll('rect')
      .data(data)
      .enter()
      .append('rect')
      .attr('x', d => x(d.name)!)
      .attr('y', d => y(d.value))
      .attr('width', x.bandwidth())
      .attr('height', d => height - margin.bottom - y(d.value))
      .attr('fill', '#4CAF50');

    // Labels
    svg.selectAll('text.label')
      .data(data)
      .enter()
      .append('text')
      .attr('class', 'label')
      .attr('x', d => x(d.name)! + x.bandwidth() / 2)
      .attr('y', d => y(d.value) - 5)
      .attr('text-anchor', 'middle')
      .attr('fill', '#000')
      .style('font-size', '12px')
      .text(d => `${d.name}: ${d.value}`);

    // X-axis
    svg.append('g')
      .attr('transform', `translate(0,${height - margin.bottom})`)
      .call(d3.axisBottom(x));

    // Y-axis
    svg.append('g')
      .attr('transform', `translate(${margin.left},0)`)
      .call(d3.axisLeft(y));
  }
}
