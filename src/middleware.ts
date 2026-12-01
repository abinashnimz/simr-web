import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || '';
    // console.log('Middleware hit! User-Agent:', userAgent);

    // List of blocked bot user agents
    const blockedBots = [
        'facebookexternalhit',
        'twitterbot',
        'linkedinbot',
        'discordbot',
        'slackbot-linkexpanding',
        'whatsapp',
        'telegrambot',
        'pinterest',
        'redditbot',
        'snapchat',
    ];

    const isBlocked = blockedBots.some((bot) => userAgent.includes(bot));

    if (isBlocked) {
        return new NextResponse(JSON.stringify({ message: 'Access Denied for Bots' }), {
            status: 403,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/:path*',
};
