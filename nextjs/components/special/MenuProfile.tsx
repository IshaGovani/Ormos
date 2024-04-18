"use client";
import useUser from "@/hooks/useUser";
import Link from "next/link";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LoaderCircle } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { usePathname, useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { ProtectedPaths } from "@/utils/supabase/protectedPaths";



export default function Profile() {
  const router = useRouter();
  const pathName = usePathname();
  const { isFetching, data } = useUser();
  const queryClient = useQueryClient();

  if (isFetching) {
    return (
      <Button variant="secondary" size="icon" className="rounded-full">
        <LoaderCircle className="h-5 w-5 animate-spin" />
      </Button>
    );
  }

  const signOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    queryClient.clear();
    router.refresh();
    if (ProtectedPaths.includes(pathName)){
        router.replace('/auth/login?next=' + pathName);
    }
  };

  return (
    <div>
      {!data.id ? (
        <Link
          href="/auth/login"
          className={buttonVariants({ variant: "outline", size: "default" })}
        >
          Login
        </Link>
      ) : (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="secondary" size="icon" className="rounded-full">
              <Avatar className="h-8 w-8">
                <AvatarImage src={data.profile_image_url} />
                <AvatarFallback>{data.email[0].toUpperCase()}</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem>
                <Link href="/settings/profile" className="w-full">
                  Profile
                </Link>
                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
              </DropdownMenuItem>
              <DropdownMenuItem>Dashboard</DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={() => signOut()}
              className="cursor-pointer"
            >
              Logout
              {/* <form action={signOut}>
                <Button variant="ghost" className="px-0">
                  Logout
                </Button>
              </form> */}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  );
}
