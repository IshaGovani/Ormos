import { createClient } from "@/utils/supabase/server";
import Link from "next/link";

export default async function Page() {
  const supabase = createClient();
  const { data: ormos_profile } = await supabase.from("ormos_profile").select();

  return (
    <>
      <pre>{JSON.stringify(ormos_profile, null, 2)}</pre>

      <div className="flex flex-col justify-center items-center gap-y-5">
        <h1 className="text-9xl font-bold">Oops!</h1>
        <h2 className="text-5xl font-semibold">You Subscription has been Expired!</h2>
        <p className="text-5xl font-semibold">Renew Now</p>
        <Link href="/">Back to Home</Link>
      </div>
    </>
  );
}
