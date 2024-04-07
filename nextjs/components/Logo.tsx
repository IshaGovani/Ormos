import { buttonVariants } from "@/components/ui/button"
import Link from "next/link";


export default function Logo() {
  return (

    <Link href="/" className={buttonVariants({ variant: "outline", size:"default" })}>ORMOS</Link>

  );
}
