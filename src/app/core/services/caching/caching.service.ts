import { HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';

interface CacheEntry {
  response: HttpResponse<unknown>;
  expiresAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class CachingService {

  private cache = new Map<string, CacheEntry>();
  private readonly TTL = 5 * 60 * 1000;

  constructor() { }

  get(key: string): HttpResponse<unknown> | null {
    const entry = this.cache.get(key);

    if (!entry) return null;

    if (Date.now() > entry.expiresAt) {
      this.cache.delete(key);
      return null;
    }

    return entry.response;
  }

  set(key: string, response: HttpResponse<unknown>, ttl = this.TTL) {
    this.cache.set(key, {
      response,
      expiresAt: Date.now() + ttl,
    });
  }

  delete(key: string): void {
    this.cache.delete(key);
  }
}
