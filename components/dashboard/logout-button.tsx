"use client";

import Cookies from "js-cookie";

export default function LogoutButton() {
  const handleLogout = () => {
    Cookies.remove("access_token");
    window.location.href = "/login";
  };

  return (
    <button
      onClick={handleLogout}
      className="rounded-lg bg-red-500 px-4 py-2 text-white"
    >
      Logout
    </button>
  );
}