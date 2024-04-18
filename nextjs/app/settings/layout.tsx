"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import SettingMenus from "./Menus";

export default function SettingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathUrl = usePathname();
  return (
    <main className="flex flex-1 flex-col gap-4 bg-muted/90 p-4 md:gap-8 md:p-10 rounded-lg">
      <div className="mx-auto grid w-full max-w-9xl gap-2">
        <h1 className="text-3xl font-semibold">Settings</h1>
      </div>
      <div className="mx-auto grid w-full max-w-9xl items-start gap-6 md:grid-cols-[180px_1fr] lg:grid-cols-[250px_1fr]">
        <nav
          className="grid gap-4 text-sm text-muted-foreground"
          x-chunk="dashboard-04-chunk-0"
        >
          {SettingMenus.map((menu, key) => (
            <Link
              key={key}
              href={`${menu.path}`}
              className={
                pathUrl === menu.path
                  ? "text-primary hover:text-primary font-semibold"
                  : "hover:text-primary font-semibold"
              }
            >
              {menu.title}
            </Link>
          ))}
        </nav>
        <div className="grid gap-6">{children}</div>
      </div>
    </main>
  );
}
