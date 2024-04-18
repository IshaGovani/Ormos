import { Menu } from "@/types/menu";

const SettingMenus: Menu[] = [
  {
    id: 1,
    title: "Profile",
    newTab: false,
    path: "/settings/profile",
  },

  {
    id: 2,
    title: "Reset Password",
    newTab: false,
    path: "/settings/reset-password",
  },

  {
    id: 2,
    title: "Change Email",
    newTab: false,
    path: "/settings/change-email",
  },
];

export default SettingMenus;
