//useFormStatus is a hook provided by React that allows you to track the status of a form submission. 
// It returns an object with a pending property that indicates whether the form is currently being submitted. 
// This can be useful for disabling the submit button while the form is being submitted, or for showing a loading indicator to the user.
"use client";
import { useFormStatus } from 'react-dom';

const SubmitButton = () => {
const {pending} = useFormStatus();

  return (
    <>
    <button type="submit" disabled={pending}>{pending ? <p>Submitting...</p> : <p>Submit</p>}</button>
    </>
  )
}

export default SubmitButton