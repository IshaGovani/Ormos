"use client"

import { Button } from "@/components/ui/button";
import { createClient } from "@/utils/supabase/client";
import { type ComponentProps } from "react";

type Props = ComponentProps<"button"> & {
  ref?: React.ForwardedRef<HTMLButtonElement>;
  next?: string;
};

export function ButtonLoginGoogle({ children, ...props }: Props) {
  const handleLoginWithGoogle = async () => {
    const supabase = createClient();
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: location.origin + "/auth/callback?next=" + props.next, // function to get your URL
      },
    });

    console.log(data, error)

  };

  

  return (
    <Button
      {...props}
      variant="outline"
      className="w-full"
      onClick={()=>handleLoginWithGoogle()}
    >
      {children}
    </Button>
  );
}
