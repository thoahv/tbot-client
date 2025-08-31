import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';

export type Timeframe = '1m' | '5m' | '1h' | '1d';

@Component({
  selector: 'app-top-bar',
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss']
})
export class TopBarComponent implements OnInit {
  pairs = ['BTC/USDT', 'ETH/USDT', 'BNB/USDT'];
  timeframes = ['1m', '5m', '15m', '1h', '4h', '1d'];

  selectedPair = 'BTC/USDT';
  selectedTimeframe = '1h';
  searchText = '';

  ngOnInit() {

  }



  constructor() { }

  onChangePair(pair: string) {
    console.log('Selected pair:', pair);
  }

  onChangeTimeframe(tf: string) {
    console.log('Selected timeframe:', tf);
  }
}
