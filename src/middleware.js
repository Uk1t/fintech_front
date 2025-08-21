import { NextResponse } from 'next/server';

export function middleware(request) {
    const acceptHeader = request.headers.get('accept');
    const supportsWebP = acceptHeader?.includes('image/webp');

    // Добавляем флаг в cookies или headers
    const response = NextResponse.next();
    response.cookies.set('supportsWebP', supportsWebP ? 'true' : 'false');

    return response;
}

export const config = {
    matcher: '/', // middleware будет работать только для главной страницы
};