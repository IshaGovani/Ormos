import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

export default function Logo({className}: {className?:string}) {
  return (

    <Link
    href="/"
    className={className}
  >
    <svg
      strokeMiterlimit={10}
      className="h-5 w-5 transition-all group-hover:scale-110"
      viewBox="0 0 24 24"
      xmlSpace="preserve"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="none" strokeWidth="2.5">
        <path
          d="M22.278 12c0 5.676-4.602 10.278-10.278 10.278S1.722 17.676 1.722 12 6.324 1.722 12 1.722"
          stroke="#FFFFFF"
        />
        <path
          d="M22.278 1.722 12 12M16.111 1.722h6.167V7.89"
          stroke="#FFFFFF"
        />
      </g>
    </svg>
    <span className="sr-only">ORMOS</span>
  </Link>
    // <Link
    //   href="/"
    //   className={buttonVariants({ variant: "outline", size: "default" })}
    // >
    //   <svg
    //     strokeMiterlimit={10}
    //     style={{
    //       fillRule: "nonzero",
    //       clipRule: "evenodd",
    //       strokeLinecap: "round",
    //       strokeLinejoin: "round",
    //     }}
    //     viewBox="0 0 24 24"
    //     xmlSpace="preserve"
    //     xmlns="http://www.w3.org/2000/svg"
    //   >
    //     <g fill="none" strokeWidth="2.5">
    //       <path
    //         d="M22.278 12c0 5.676-4.602 10.278-10.278 10.278S1.722 17.676 1.722 12 6.324 1.722 12 1.722"
    //         stroke="#2a51ff"
    //       />
    //       <path
    //         d="M22.278 1.722 12 12M16.111 1.722h6.167V7.89"
    //         stroke="#2663eb"
    //       />
    //     </g>
    //   </svg>
    //   <span className="sr-only">ORMOS</span>
    // </Link>
  );
}
