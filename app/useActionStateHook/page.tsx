// useActionState is a React hook that connects a form action to state management.
// It automatically updates component state based on the return value of an action function.
// It works with <form action={...}> instead of onSubmit.
// The action function receives (prevState, formData) as arguments.
// Whatever the action function returns becomes the new state.
// It helps reduce manual useState + handleSubmit boilerplate.
// Commonly used with Server Actions in Next.js App Router.
// For loading status, combine it with useFormStatus.

"use client";
import SubmitButton from "@/components/SubmitButton";
import React, { useActionState} from "react";
import { useFormStatus } from "react-dom";



export default function UseActionStateHook() {

    function submitForm(prevState,formData: FormData) {
           const message = formData.get("message") as string;
           return message;
  }

  const[state,formAction] = useActionState(submitForm,null);

  return (
    <>
      <form action={formAction}>
        <textarea name="message" placeholder="Enter your message here" />
        <SubmitButton/>
        {state && <p>Message: {state}</p>}
      </form>
    </>
  );
}
