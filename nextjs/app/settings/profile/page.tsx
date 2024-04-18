import Link from "next/link";
import ProfileForm from "./ProfileForm";
import { createClient } from "@/utils/supabase/server";
import { buttonVariants } from "@/components/ui/button";

const UserData = async () => {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user?.id) {
    const { data } = await supabase
      .from("ormos_profile")
      .select("*")
      .eq("id", user.id)
      .single();
    return data;
  }

  return null;
};

export default async function ProfilePage() {
  const userData = await UserData();

  return (
    <>
      <ProfileForm userData={userData} />
      <Link
        href="/create-business-account"
        className={buttonVariants({ variant: "success", size: "default" })}
      >
        Create Business Account
      </Link>
    </>
  );
}
