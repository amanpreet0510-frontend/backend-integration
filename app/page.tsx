import Image from "next/image";
import Users from "@/app/users/page";
import UseHook from "./useHook/page";
import UseActionStateHook from "./useActionStateHook/page";
import UseOptimisticHook from "./useOptimisticHook/page";
import ReducerHook from "./useReducerHook/page";
import FormReducerHook from "./useReducerHook/file";
import FocusInput from "./useRefHook/page";
import UseRefHook from "./useRefHook/file";
import Timer from "./useRefHook/timer";
import ContextHook from "./commonLayout/useContextHook/page";
import ThemeProvider from "./ThemeProvider";
import CommonLayout from "./commonLayout/layout";
import Dashboard from "./Dashboard/page";
import AuthProvider from "@/Context/AuthContext";

export default function Home() {
  return (
    <>
      <ThemeProvider>
        {/* <Users/> */}
        <UseHook />
        <UseActionStateHook />
        <UseOptimisticHook />
        <ReducerHook />
        <FormReducerHook />
        <FocusInput />
        <UseRefHook />
        <Timer />
        <CommonLayout>
          <ContextHook />
          </CommonLayout>
          <AuthProvider>
            <Dashboard/>
          </AuthProvider>
      </ThemeProvider>
    </>
  );
}

