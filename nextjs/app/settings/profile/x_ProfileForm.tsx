"use client";
import React, { useEffect } from 'react';
import { useForm, useFormState } from "react-hook-form";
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
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useUser from "@/hooks/useUser";
import { ButtonSubmit } from "@/components/special/ButtonSubmit";
import { update } from "./SaveAction";

const schema = yup.object().shape({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().required("Email is required").email("Invalid email"),
  phone: yup.string().required("Phone is required"),
});


export default function ProfileForm({userData}: {userData:any}) {
  // const { isFetching, data } = useUser();

  const {
    register,
    formState,
  } = useForm({
    // resolver: yupResolver(schema),
    // defaultValues: { 
    //   first_name: userData.first_name,
    //   last_name: userData.last_name,
    //   email: userData.email,
    //   phone: userData.phone,
    // }
    mode: "onChange",
    defaultValues: { first_name: "999999", last_name: "99999", email: "asdasd", phone: '234234' }
  });

  const {errors, touchedFields, isDirty, dirtyFields} = formState;

  console.log({touchedFields, dirtyFields})

  // const { dirtyFields } = useFormState({
  //   control
  // });

  // useEffect(() => {
  //   if (data) {
  //     setValue('first_name', data.first_name || '');
  //     setValue('last_name', data.last_name || '');
  //     setValue('email', data.email || '');
  //     setValue('phone', data.phone || '');
  //   }
  // }, [data, setValue]); 

  const SaveProfile = async (formData: FormData) => {
    console.log('dirtyFields', isDirty, dirtyFields)
    // await update("ormos_profile", data.id, formData);
  }

  const handleChange = (e: any) => {
    // console.log(e.target.name, e.target.value)
    // dirtyFields[e.target.name] = e.target.value;
    // setValue(e.target.name, e.target.value);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Your Profile</CardTitle>
          <CardDescription>
            Used to identify your store in the marketplace.
          </CardDescription>
        </CardHeader>
        <form id='profile-form'>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first_name">First name</Label>
                  <Input
                    {...register("first_name")}
                    id="first_name"
                    placeholder="Please enter your first name"
                    // disabled={isFetching}
                    // onChange={handleChange}
                  />
                  {errors.first_name && <small className="px-3 text-red-500">{errors.first_name.message}</small>}
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <input
                    {...register("last_name")}
                    id="last-name"
                    placeholder="Please enter your last name"
                    // disabled={isFetching}
                    onChange={handleChange}
                  />
                  {errors.last_name && <small className="px-3 text-red-500">{errors.last_name.message}</small>}
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <input
                  id="email"
                  {...register("email")}
                  type="email"
                  placeholder="Please enter your email"
                  // disabled={isFetching}
                  onChange={handleChange}
                />
                {errors.email && <small className="px-3 text-red-500">{errors.email.message}</small>}
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone">Phone</Label>
                <input
                  id="phone"
                  {...register("phone")}
                  type="text"
                  placeholder="Please enter your Phone number"
                  // disabled={isFetching}
                  onChange={handleChange}
                />
                {errors.phone && <small className="px-3 text-red-500">{errors.phone.message}</small>}
              </div>
            </div>
          </CardContent>
          <CardFooter className="border-t px-6 py-4">
            <ButtonSubmit formAction={SaveProfile}>Save</ButtonSubmit>
          </CardFooter>
        </form>
        <pre>{JSON.stringify(formState, null, 2)}</pre>
      </Card>
    </>
  );
}
