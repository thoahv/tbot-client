import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { Candle, TbotService } from 'app/main/auth/tbot.service';
import { createChart, IChartApi, ISeriesApi, UTCTimestamp, CandlestickData } from 'lightweight-charts';

@Component({
  selector: 'app-chart',
  template: `<div #chartContainer class="chart-container"></div>`,
  styles: [`.chart-container { width: 100%; height: 600px; }`],
})
export class ChartComponent implements OnInit {
  @ViewChild('chartContainer', { static: true }) chartContainer!: ElementRef;
  @Input() pair!: string;
  @Input() timeframe!: string;

  private chart!: IChartApi;
  private candleSeries!: ISeriesApi<'Candlestick'>;

  constructor(private tbotService: TbotService) { }


  ngOnInit(): void {
    this.chart = createChart(this.chartContainer.nativeElement, {
      width: this.chartContainer.nativeElement.clientWidth,
      height: 450,
      layout: {
        background: { color: '#131722' }, // ✅ v4.2.3 dùng background.color
        textColor: '#d1d4dc',
      },
      grid: {
        vertLines: { color: '#334158' },
        horzLines: { color: '#334158' },
      },
      timeScale: {
        timeVisible: true,
        secondsVisible: false,
      },
    });

    this.candleSeries = this.chart.addCandlestickSeries({
      upColor: '#26a69a',
      downColor: '#ef5350',
      borderVisible: false,
      wickUpColor: '#26a69a',
      wickDownColor: '#ef5350',
    });

    // const mockData: CandlestickData[] = [
    //   { time: { year: 2023, month: 9, day: 1 }, open: 25000, high: 25200, low: 24800, close: 25100 },
    //   { time: { year: 2023, month: 9, day: 2 }, open: 25100, high: 25500, low: 25000, close: 25300 },
    //   { time: { year: 2023, month: 9, day: 3 }, open: 25300, high: 25600, low: 25200, close: 25400 },
    //   { time: { year: 2023, month: 9, day: 4 }, open: 25400, high: 25700, low: 25300, close: 25500 },
    // ];



    // this.candleSeries.setData(mockData);
    // this.chart.timeScale().fitContent();

    // console.log("Hello", this.chartContainer.nativeElement.clientWidth);


  }

  ngAfterViewInit(): void {
    // Gọi Binance API và hiển thị nến
    this.tbotService.getCandles('BTCUSDT', '1h', 100).subscribe((candles: Candle[]) => {
      console.log("candles",candles)
      this.candleSeries.setData(candles);
      this.chart.timeScale().fitContent();
    });
  }
}
