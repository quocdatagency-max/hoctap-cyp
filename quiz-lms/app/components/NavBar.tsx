"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function NavBar() {
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("");

  useEffect(() => {
    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        setEmail("");
        setRole("");
        return;
      }
      setEmail(data.user.email ?? "");

      const { data: prof } = await supabase
        .from("profiles")
        .select("role")
        .eq("user_id", data.user.id)
        .single();
      setRole(prof?.role ?? "student");
    })();
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/login";
  };

  return (
    <header className="border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-semibold">
            Khoa Y YCP
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <Link href="/practice" className="hover:underline">
              Thi thử
            </Link>
            <Link href="/materials" className="hover:underline">
              Bài giảng & giáo trình
            </Link>
            <Link href="/ai" className="hover:underline">
              AI hỗ trợ học
            </Link>
            {role === "teacher" || role === "admin" ? (
              <>
                <Link href="/admin/import" className="hover:underline">
                  Import câu hỏi
                </Link>
                <Link href="/admin/materials" className="hover:underline">
                  Quản lý học liệu
                </Link>
              </>
            ) : null}
          </nav>
        </div>

        <div className="text-sm flex items-center gap-2">
          {email ? (
            <>
              <span className="hidden sm:inline">{email}</span>
              <span className="px-2 py-1 border rounded text-xs">{role || "student"}</span>
              <button className="border rounded px-3 py-1" onClick={logout}>
                Đăng xuất
              </button>
            </>
          ) : (
            <Link href="/login" className="border rounded px-3 py-1">
              Đăng nhập
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
