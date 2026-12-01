import { NextResponse } from 'next/server';
import { OAuth2Client } from 'google-auth-library';

// We fall back to a mock client ID if not provided, but it will fail verification if the token isn't meant for it.
const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || 'mock-client-id';
const client = new OAuth2Client(GOOGLE_CLIENT_ID);

export async function POST(req: Request) {
  try {
    const { credential, access_token } = await req.json();

    if (!credential && !access_token) {
      return NextResponse.json({ ok: false, message: 'Missing credential or access_token' }, { status: 400 });
    }

    let email, name, sub, picture;

    if (credential) {
      // Verify the Google ID token
      const ticket = await client.verifyIdToken({
        idToken: credential,
        audience: GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload) {
        return NextResponse.json({ ok: false, message: 'Invalid token payload' }, { status: 401 });
      }

      email = payload.email;
      name = payload.name;
      sub = payload.sub;
      picture = payload.picture;
    } else if (access_token) {
      // Verify the access token by fetching user info
      const userInfoRes = await fetch(`https://www.googleapis.com/oauth2/v3/userinfo?access_token=${access_token}`);
      if (!userInfoRes.ok) {
        return NextResponse.json({ ok: false, message: 'Invalid access token' }, { status: 401 });
      }
      const data = await userInfoRes.json();
      email = data.email;
      name = data.name;
      sub = data.sub;
      picture = data.picture;
    }

    // --- Backend Integration ---
    // At this point, we know the user is authentically logged in with Google.
    // If your main backend (`apis.xesports.pro`) has an endpoint that accepts an `id_token` (credential),
    // you would typically forward the credential to it like this:
    // 
    // const backendRes = await fetch('https://apis.xesports.pro/v1/user/auth/google/verify', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ id_token: credential })
    // });
    // const data = await backendRes.json();
    // return NextResponse.json(data);

    // Since we are mocking the backend part here (as we don't have the explicit backend endpoint),
    // we generate a mock session format that the frontend expects.
    return NextResponse.json({
      ok: true,
      data: {
        token: `google-auth-mock-token-${sub}`,
        username: name || email?.split('@')[0] || "GoogleUser",
        _id: sub,
        email: email,
        fullName: name,
        picture: picture
      }
    });

  } catch (error: any) {
    console.error('Google Auth verification error:', error);
    return NextResponse.json({ ok: false, message: 'Invalid token or verification failed' }, { status: 401 });
  }
}
