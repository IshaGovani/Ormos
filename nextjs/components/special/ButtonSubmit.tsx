"use client";

import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { useFormStatus } from "react-dom";
import { type ComponentProps } from "react";

type Props = ComponentProps<"button"> & {
  ref?: React.ForwardedRef<HTMLButtonElement>;
};

export function ButtonSubmit({ children, ...props }: Props) {
  
  const { pending, action } = useFormStatus();

  const isPending = pending && action === props.formAction;

  return (
    <Button {...props} type="submit" className={props.className}>
      {isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : children}
    </Button>
  );
}
