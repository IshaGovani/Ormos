"use server";
import { createClient } from "@/utils/supabase/server";

export async function PasswordReset() {
  const supabase = createClient();

  const { data, error } = await supabase.auth.updateUser({
    password: "123456",
  });

  console.log(">>>>>>>>>>>>>>", data);

  // const { error, data } = await supabase
  //     .from(model)
  //     .update(vals)
  //     .eq('id', record)

  // if (error){
  //     console.error(error);
  // }

  return true;
}
