import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { ShieldAlert } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ButtonSubmit } from "@/components/special/ButtonSubmit";
import { ButtonLoginGoogle } from "@/components/special/ButtonLoginGoogle";

export default function LoginForm({
  searchParams,
}: {
  searchParams: { next:string, name: string; message: string };
}) {
  const signIn = async (formData: FormData) => {
    "use server";

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const supabase = createClient();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return redirect(
        `/auth/login?name=${error.name}&message=${error?.message}`
      );
    }

    return redirect("/dashboard");
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <Card className="w-full max-w-sm">
          <CardHeader>
            <CardTitle className="text-2xl">Login</CardTitle>
            <CardDescription>
              Enter your email below to login to your account.
            </CardDescription>
          </CardHeader>

          <form id="login-form" className="">
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link
                    href="#"
                    className="ml-auto inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
                <Input id="password" name="password" type="password" required />
              </div>

              <ButtonSubmit formAction={signIn}>Sign in</ButtonSubmit>
              <ButtonLoginGoogle next={searchParams.next}>Login with Google</ButtonLoginGoogle>

              <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{" "}
                <Link href="/auth/create-account" className="underline">
                  Sign up
                </Link>
              </div>
            </CardContent>
          </form>
        </Card>
        {searchParams?.message && (
          <Alert className="mt-6 max-w-sm" variant="destructive">
            <ShieldAlert className="h-4 w-4" />
            <AlertTitle>{searchParams.message}</AlertTitle>
          </Alert>
        )}
      </div>
    </>
  );
}
