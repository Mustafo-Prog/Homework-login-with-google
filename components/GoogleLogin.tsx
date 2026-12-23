"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";

type User = { name: string; email: string; picture: string };

declare global {
  interface Window {
    handleLogin: (response: { credential: string }) => void;
  }
}

export default function GoogleLogin() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    window.handleLogin = (response) => {
      setUser(jwtDecode<User>(response.credential));
    };
  }, []);

  return (
    <>
      <Script src="https://accounts.google.com/gsi/client" />
      <div
        id="g_id_onload"
        data-client_id={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID}
        data-callback="handleLogin"
      />
      <div className={user ? "hidden" : "mt-8"}>
        <div className="g_id_signin" data-type="standard" data-size="large" />
      </div>

      {user && (
        <div className="mt-8 flex items-center gap-4">
          <img
            src={user.picture}
            alt=""
            referrerPolicy="no-referrer"
            className="size-14 rounded-full"
          />
          <div className="min-w-0">
            <p className="font-semibold">{user.name}</p>
            <p className="truncate opacity-75">{user.email}</p>
          </div>
        </div>
      )}
    </>
  );
}