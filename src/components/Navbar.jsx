'use client';

import { signOut, useSession } from 'next-auth/react';
import { LayoutDashboard, LogOut, User as UserIcon } from 'lucide-react';
import Image from 'next/image';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 text-blue-600">
            <LayoutDashboard size={28} />
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Executive
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3 py-1.5 px-3 rounded-full bg-gray-50 border border-gray-100">
              {session?.user?.image ? (
                <Image
                  src={session.user.image}
                  alt={session.user.name}
                  width={24}
                  height={24}
                  className="rounded-full"
                />
              ) : (
                <UserIcon size={20} className="text-gray-400" />
              )}
              <span className="text-sm font-medium text-gray-700 hidden sm:block">
                {session?.user?.name || 'Guest User'}
              </span>
            </div>
            
            <button
              onClick={() => signOut({ callbackUrl: '/login' })}
              className="group flex items-center gap-2 text-gray-500 hover:text-red-600 transition-colors duration-200"
            >
              <LogOut size={20} className="group-hover:translate-x-0.5 transition-transform" />
              <span className="text-sm font-semibold">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
