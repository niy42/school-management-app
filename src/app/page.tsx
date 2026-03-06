"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (!token) {
      router.replace("/admin/dashboard");
    } else {
      router.replace("/dashboard");
    }
  }, [router]);

  return <p>Checking authentication...</p>;
}
