"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  ClipboardList, 
  BookOpen, 
  GraduationCap, 
  Users, 
  UserCheck, 
  Layers, 
  LogOut, 
  Settings, 
  User,
  Menu,
  Server
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(path);
  };

  const menuItems = [
    {
      title: "Menu Utama",
      items: [
        { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      ]
    },
    {
      title: "Manajemen Ujian",
      items: [
        { name: "Daftar Ujian", href: "/dashboard/ujian", icon: ClipboardList },
        { name: "Bank Soal", href: "/dashboard/bank-soal", icon: BookOpen },
        { name: "Hasil & Nilai", href: "/dashboard/hasil", icon: GraduationCap },
      ]
    },
    {
      title: "Data Master",
      items: [
        { name: "Data Siswa", href: "/dashboard/siswa", icon: Users },
        { name: "Data Guru", href: "/dashboard/guru", icon: UserCheck },
        { name: "Kelas & Mapel", href: "/dashboard/kelas", icon: Layers },
      ]
    },
    {
      title: "Pengaturan Sistem",
      items: [
        { name: "Server Backend", href: "/dashboard/backend", icon: Server },
      ]
    }
  ];

  return (
    <div className="drawer lg:drawer-open h-screen">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col bg-base-200 overflow-y-auto">
        {/* Navbar */}
        <div className="navbar bg-base-100 shadow-sm sticky top-0 z-50 px-4">
          <div className="flex-none lg:hidden">
            <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
              <Menu className="w-6 h-6" />
            </label>
          </div>
          <div className="flex-1">
            <a className="btn btn-ghost text-xl text-primary font-bold hidden lg:flex gap-2 items-center">
              <span className="bg-primary text-primary-content p-1.5 rounded-lg text-sm flex items-center justify-center font-black">EB</span>
              ExamBrowser Pro
            </a>
          </div>
          <div className="flex-none gap-2">
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg">
                  A
                </div>
              </div>
              <ul tabIndex={0} className="mt-3 z-[1] p-2 shadow menu menu-sm dropdown-content bg-base-100 rounded-box w-52 border border-base-200">
                <li className="menu-title px-4 py-2"><span>Admin CBT</span></li>
                <div className="divider my-1"></div>
                <li><a><User className="w-4 h-4 mr-2" /> Profile<span className="badge badge-primary badge-sm">New</span></a></li>
                <li><a><Settings className="w-4 h-4 mr-2" /> Settings</a></li>
                <div className="divider my-1"></div>
                <li><Link href="/" className="text-error"><LogOut className="w-4 h-4 mr-2" /> Logout</Link></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Page content */}
        <main className="p-6 flex-1">
          {children}
        </main>
      </div> 
      
      {/* Sidebar */}
      <div className="drawer-side z-50">
        <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label> 
        <div className="w-72 min-h-full bg-base-100 text-base-content border-r border-base-200/50 flex flex-col p-4">
          <div className="mb-6 px-4 py-2">
             <a className="text-2xl text-primary font-bold flex gap-2 items-center">
               <span className="bg-primary text-primary-content p-1.5 rounded-lg text-xs flex items-center justify-center font-black">EB</span>
               ExamBrowser
             </a>
          </div>
          
          <ul className="menu p-0 flex-1 gap-1">
            {menuItems.map((group, groupIdx) => (
              <div key={groupIdx} className="mb-4">
                <li className="menu-title px-4 mb-1 text-xs uppercase font-bold tracking-wider text-base-content/40">{group.title}</li>
                {group.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <li key={itemIdx}>
                      <Link 
                        href={item.href} 
                        className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                          active 
                            ? "bg-primary text-primary-content font-semibold shadow-md shadow-primary/20 hover:bg-primary/95" 
                            : "hover:bg-base-200 text-base-content/85 hover:text-base-content"
                        }`}
                      >
                        <Icon className={`w-5 h-5 transition-colors ${active ? "text-primary-content" : "text-base-content/50"}`} />
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </div>
            ))}
          </ul>
          
          <div className="mt-auto border-t border-base-200 pt-4 px-4 text-xs text-base-content/50 flex flex-col gap-1">
            <p className="font-semibold">ExamBrowser Enterprise</p>
            <p>v1.2.0 • Licensed Admin</p>
          </div>
        </div>
      </div>
    </div>
  );
}
