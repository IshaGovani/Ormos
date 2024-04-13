import Link from "next/link";
import { headers } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ButtonSubmit } from "@/components/special/ButtonSubmit";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert } from "lucide-react";
import { ButtonLoginGoogle } from "@/components/special/ButtonLoginGoogle";

export default function LoginForm({
  searchParams,
}: {
  searchParams: { type: string; name: string; message: string };
}) {
  const signUp = async (formData: FormData) => {
    "use server";

    const origin = headers().get("origin");
    const firstName = formData.get("first_name") as string;
    const lastName = formData.get("last_name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const supabase = createClient();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
        },
        emailRedirectTo: `${origin}/auth/callback`,
      },
    });

    if (data?.user?.identities?.length === 0) {
      return redirect(
        `/auth/create-account?type=error&message=User already exists`
      );
    }

    if (error) {
      return redirect(
        `/auth/create-account?type=error&&name=${error.name}&message=${error?.message}`
      );
    }

    return redirect("/profile");
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <Card className="mx-auto max-w-sm">
          <CardHeader>
            <CardTitle className="text-xl">Create New Account</CardTitle>
            <CardDescription>
              Enter your information to create an account
            </CardDescription>
          </CardHeader>
          <form id="signup-form" className="">
            <CardContent>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="first-name">First name</Label>
                    <Input
                      name="first_name"
                      id="first-name"
                      placeholder="Bharat"
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input
                      name="last_name"
                      id="last-name"
                      placeholder="Shah"
                      required
                    />
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="m@example.com"
                    required
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" name="password" type="password" />
                </div>
                <ButtonSubmit formAction={signUp}>
                  Create an account
                </ButtonSubmit>
              </div>
            </CardContent>
          </form>
          <CardContent>
            <ButtonLoginGoogle>Sign up with Google</ButtonLoginGoogle>
            <div className="mt-4 text-center text-sm">
              Already have an account?{" "}
              <Link href="/auth/login" className="underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
        {searchParams?.message && (
          <Alert
            className="mt-6 max-w-sm"
            variant={`${
              searchParams.type == "error" ? "destructive" : "primary"
            }`}
          >
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>{searchParams.message}</AlertTitle>
          </Alert>
        )}
      </div>
    </>
  );
}
