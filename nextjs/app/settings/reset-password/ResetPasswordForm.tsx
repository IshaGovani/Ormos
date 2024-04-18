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
import { ButtonSubmitHook } from "@/components/special/ButtonSubmitHook";
// import { SaveAction } from "./SaveAction";
import { Check, CircleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { PasswordReset } from "./ResetAction";

const schema = yup.object().shape({
  current_password: yup.string().required("Current password is required"),
  new_password: yup.string().required("Please enter your new password"),
  confirm_password: yup
    .string()
    .oneOf([yup.ref("new_password")], "Passwords does not must match"),
});

export default function ResetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting, isSubmitted },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(schema),
  });

  const myFunctionWithArgs = () => {
    console.log("Function called with arguments:");
  };

  const onSubmit = async (data: any) => {
    console.log("data", data);

    await PasswordReset();

  };

  const ResetPawword = async (formData: FormData) => {
    console.log(
      formData.get("current_password"),
      formData.get("new_password"),
      formData.get("confirm_password")
    );
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Reset Password</CardTitle>
          <CardDescription>
            You will need your current password in order to reset the password.
          </CardDescription>
        </CardHeader>
        <form
          id="reset-password"
          className="flex flex-col space-y-5"
          onSubmit={handleSubmit(onSubmit)}
        >
          <CardContent className="px-6 py-0">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="current_password">Current Password</Label>
                <Input
                  {...register("current_password")}
                  id="current_password"
                  placeholder="Please enter your current password"
                  type="password"
                />
                {errors.current_password && (
                  <small className="px-3 text-destructive">
                    {`${errors.current_password.message}`}
                  </small>
                )}
              </div>
              <Separator className="my-4" />
              <div className="grid gap-2">
                <Label htmlFor="new_password">New Password</Label>
                <Input
                  {...register("new_password")}
                  id="new_password"
                  placeholder="Please enter your new password"
                  type="password"
                />
                {errors.new_password && (
                  <small className="px-3 text-destructive">
                    {`${errors.new_password.message}`}
                  </small>
                )}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="confirm_password">Confirm Password</Label>
                <Input
                  {...register("confirm_password")}
                  id="confirm_password"
                  placeholder="Please enter your confirm new password"
                  type="password"
                />
                {errors.confirm_password && (
                  <small className="px-3 text-destructive">
                    {`${errors.confirm_password.message}`}
                  </small>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t p-0 px-6 py-6">
            <ButtonSubmitHook
              formstate={{ submitting: isSubmitting, submitted: isSubmitted }}
              disabled= {isValid? false: true}
            >
              Reset
            </ButtonSubmitHook>
          </CardFooter>
        </form>
      </Card>
    </>
  );
}
