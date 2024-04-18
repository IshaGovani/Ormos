"use client";

import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { type ComponentProps } from "react";

type Props = ComponentProps<"button"> & {
  ref?: React.ForwardedRef<HTMLButtonElement>;
  formstate?: {
    submitting: boolean;
    submitted: boolean;
  }
  
};

export function ButtonSubmitHook({ children, ...props }: Props) {
    console.log(props.formstate)
  return (
    <Button {...props} type="submit" className={props.className}>
        {props.formstate?.submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : children}
    </Button>
  );
}
