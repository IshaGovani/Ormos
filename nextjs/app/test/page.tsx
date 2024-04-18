import { ButtonSubmit } from "@/components/special/ButtonSubmit";
import { createClient } from "@/utils/supabase/server";
import * as React from "react";

export default function Page() {
  const sendSMS = async (formData: FormData) => {
    "use server";
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      phone: "+918000111238",
      password: "some-password",
    });

    console.log(data, error);
  };

  return (
    <form id="login-form" className="">
      <input></input>
      <ButtonSubmit formAction={sendSMS}>Send SMS</ButtonSubmit>
    </form>
  );
}
