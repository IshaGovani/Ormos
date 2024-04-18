import { createClient } from "@/utils/supabase/client";
import { useQuery } from "@tanstack/react-query";

const initUser = {
  id: "",
  created_at: "",
  email: "",
  phone: "",
  first_name: "",
  last_name: "",
  profile_image_url: "",
};

export default function useUser() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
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
      return initUser;
    },
  });
}
