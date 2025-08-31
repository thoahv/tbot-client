// binance.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface Candle {
    time: { year: number; month: number; day: number };
    open: number;
    high: number;
    low: number;
    close: number;
}

@Injectable({ providedIn: 'root' })
export class TbotService {
    private apiUrl = 'https://api.binance.com/api/v3/klines';

    constructor(private http: HttpClient) { }

    // binance.service.ts
    getCandles(symbol: string = 'ETHUSDT', interval: string = '1h', limit: number = 100): Observable<any[]> {
        const url = `${this.apiUrl}?symbol=${symbol}&interval=${interval}&limit=${limit}`;

        return this.http.get<any[]>(url).pipe(
            map(res =>
                res.map(k => {
                    return {
                        time: Math.floor(k[0] / 1000), // ✅ Open time, convert ms -> seconds
                        open: parseFloat(k[1]),
                        high: parseFloat(k[2]),
                        low: parseFloat(k[3]),
                        close: parseFloat(k[4]),
                    };
                })
            )
        );
    }

}
