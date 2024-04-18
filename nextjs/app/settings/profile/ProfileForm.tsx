"use client";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/use-toast";
import { ButtonSubmit } from "@/components/special/ButtonSubmit";
import { SaveAction } from "./SaveAction";
import { Check, CircleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface DirtyFormData {
  [key: string]: any;
}

const schema = yup.object().shape({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().required("Email is required").email("Invalid email"),
  phone: yup.string().required("Phone is required"),
});

export default function ProfileForm({ userData }: { userData: any }) {
  const { toast } = useToast();
  const {
    register,
    formState: { errors, isDirty, dirtyFields },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
    defaultValues: {
      first_name: userData.first_name,
      last_name: userData.last_name,
      email: userData.email,
      phone: userData.phone,
    },
  });

  const SaveProfile = async (formData: FormData) => {
    if (isDirty) {
      const dirtyFieldsData: DirtyFormData = {};
      Object.keys(dirtyFields).forEach((fieldName) => {
        dirtyFieldsData[fieldName] = formData.get(fieldName);
      });
      const saved = await SaveAction(
        "ormos_profile",
        userData.id,
        dirtyFieldsData
      );
      if (saved) {
        toast({
          title: "Profile Saved",
        });
      }
    }
    toast({
      title: "Nothing Updated.",
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Profile</CardTitle>
        <CardDescription>
          Used to identify your store in the marketplace.
        </CardDescription>
      </CardHeader>
      <form id="profile-form" className="flex flex-col space-y-5">
        <CardContent className="px-6 py-0">
          <div className="grid gap-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="first_name">First name</Label>
                <Input
                  {...register("first_name")}
                  id="first_name"
                  placeholder="Please enter your first name"
                />
                {errors.first_name && (
                  <small className="px-3 text-destructive">
                    {`${errors.first_name.message}`}
                  </small>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="last_name">Last name</Label>
                <Input
                  {...register("last_name")}
                  id="last_name"
                  placeholder="Please enter your last name"
                />
                {errors.last_name && (
                  <small className="px-3 text-red-500">
                    {`${errors.last_name.message}`}
                  </small>
                )}
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email" className="flex w-full items-center">
                Email
              </Label>
              <div className="flex w-full items-center space-x-2">
                <div className="w-full">
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="Please enter your email"
                    readOnly
                  />
                  {errors.email && (
                    <small className="px-3 text-red-500">
                      {`${errors.email.message}`}
                    </small>
                  )}
                </div>
                <Badge variant="outline" className="h-9 ml-3" title="Varified">
                  <Check strokeWidth={3} className="text-success h-5 w-5" />
                </Badge>
              </div>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="phone">Phone</Label>
              <div className="flex w-full items-center space-x-2">
                <div className="w-full">
                  <Input
                    id="phone"
                    {...register("phone")}
                    type="text"
                    placeholder="Please enter your Phone number"
                  />
                  {errors.phone && (
                    <small className="px-3 text-red-500">
                      {`${errors.phone.message}`}
                    </small>
                  )}
                </div>

                <Badge
                  variant="outline"
                  className="h-9 ml-3"
                  title="Not Varified"
                >
                  <CircleAlert
                    strokeWidth={3}
                    className="text-warning h-5 w-5"
                  />
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="border-t p-0 px-6 py-6">
          <ButtonSubmit formAction={SaveProfile}>Save</ButtonSubmit>
        </CardFooter>
      </form>
    </Card>
  );
}
