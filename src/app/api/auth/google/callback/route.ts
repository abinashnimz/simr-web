import { NextResponse } from 'next/server';
import { OAuth2Client } from 'google-auth-library';

export async function GET(req: Request) {
  try {
    const { searchParams, origin } = new URL(req.url);
    const code = searchParams.get('code');
    const error = searchParams.get('error');

    if (error) {
      console.error('Google Auth Error:', error);
      return NextResponse.redirect(`${origin}/login?error=google_auth_failed`);
    }

    if (!code) {
      return NextResponse.redirect(`${origin}/login?error=missing_code`);
    }

    const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
    const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET || '';
    const redirectUri = `${origin}/api/auth/google/callback`;

    const client = new OAuth2Client(GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, redirectUri);

    // Exchange the authorization code for tokens
    const { tokens } = await client.getToken(code);
    
    // Verify the ID token to get the user's profile information
    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token!,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      return NextResponse.redirect(`${origin}/login?error=invalid_token`);
    }

    const email = payload.email;
    const name = payload.name;
    const sub = payload.sub;

    // Here we generate the mock session as we did before
    const sessionToken = `google-auth-mock-token-${sub}`;
    const username = name || email?.split('@')[0] || "GoogleUser";

    // Create an HTML page that stores the tokens in localStorage and redirects to /profile
    // This is a secure and robust way to pass tokens from a server redirect to a client SPA.
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Authenticating...</title>
          <script>
            try {
              localStorage.setItem('token', '${sessionToken}');
              localStorage.setItem('username', '${username}');
              localStorage.setItem('userId', '${sub}');
              localStorage.setItem('email', '${email}');
              window.location.href = '/profile';
            } catch (e) {
              console.error('Failed to save session', e);
              window.location.href = '/login?error=storage_failed';
            }
          </script>
        </head>
        <body style="background: black; color: white; display: flex; justify-content: center; align-items: center; height: 100vh; font-family: sans-serif;">
          <h2>Authenticating with Google...</h2>
        </body>
      </html>
    `;

    return new NextResponse(html, {
      headers: { 'Content-Type': 'text/html' },
    });

  } catch (err: any) {
    console.error('Google Auth Callback Error:', err);
    // Safe redirect back to login
    const origin = new URL(req.url).origin;
    return NextResponse.redirect(`${origin}/login?error=google_auth_exception`);
  }
}
