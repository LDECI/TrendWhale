import { NextResponse } from 'next/server';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_URL || "",
  token: process.env.UPSTASH_REDIS_TOKEN || "",
});

const ratelimit = new Ratelimit({
  redis: redis,
  limiter: Ratelimit.slidingWindow(10, '1m'), // 1分钟10次请求
});

export async function middleware(request: Request) {
  // 只对 API 路由进行速率限制
  if (request.url.includes('/api/')) {
    try {
      if (!process.env.UPSTASH_REDIS_URL) {
        return NextResponse.next();
      }
      
      const ip = request.ip || request.headers.get('x-forwarded-for') || '127.0.0.1';
      const { success, remaining } = await ratelimit.limit(ip);
      
      const response = success 
        ? NextResponse.next()
        : NextResponse.json(
            { error: 'Rate limit exceeded. Please try again later.' },
            { status: 429 }
          );
      
      // 添加速率限制头部
      response.headers.set('X-RateLimit-Limit', '10');
      response.headers.set('X-RateLimit-Remaining', remaining.toString());
      
      return response;
    } catch (error) {
      console.error('Rate limit error:', error);
      return NextResponse.next();
    }
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: '/api/:path*',
};
