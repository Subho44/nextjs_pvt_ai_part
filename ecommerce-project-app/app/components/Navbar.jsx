"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const logoutuser = async()=>{
    await fetch("/api/auth/logout", {
      method:"POST",
    });
    router.push("/login");
  }

return <>
 <nav className="bg-slate-900 px-6 py-4 shadow-lg">
          <div className="mx-auto flex max-w-6xl items-center justify-between text-white">
            <Link href="/" className="text-2xl text-white font-bold">
              Shoapperdot
            </Link>
            <div className="space-x-5">
              <Link href="/" className="hover:text-blue-300">Home</Link>
              <Link href="/products" className="hover:text-blue-300">products</Link>
              <Link href="/admin/products" className="hover:text-blue-300">AdminPanel</Link>
              <Link href="/login" className="hover:text-blue-300">Login</Link>
              <button onClick={logoutuser} className="rounded-lg bg-red-600 px-4 py-2 text-white">
                Logout
              </button>
            </div>
          </div>

        </nav>




</>


}