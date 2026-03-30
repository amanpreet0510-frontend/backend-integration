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
import TrackCount from "./useRefHook/TrackCount";
import { AuthProvider } from "@/Context/AuthContext";
import StorePreviousValue from "@/app/useRefHook/StorePreviousValue"
import UseMemoHook from "./useMemoHook/page";
import HeavyComputation from "./useMemoHook/file";
import MemoizeFunction from "./useCallback/ParentComponent";
import UseLayoutEffect from "./useLayoutEffect/page";
import DomExample from "./useLayoutEffect/DomExample";
import UiFlickerEx from "./useLayoutEffect/UiFlickerEx";
import Pagination from "./pagination/page";
import AxiosFetch from "./pagination/axiosFetch";
import Todo from "./TodoApp/page";


export default function Home() {
  return (
    <>
      <AuthProvider>
        <ThemeProvider>
          {/* <Users/> */}
          {/* <UiFlickerEx/>
          <UseLayoutEffect/>
          <DomExample/>
          <UseHook />
          <UseActionStateHook />
          <UseOptimisticHook />
          <ReducerHook />
          <FormReducerHook />
          <FocusInput />
          <Timer />
          <CommonLayout>
          <ContextHook />
          </CommonLayout>
          <Dashboard />
          <TrackCount />
          <StorePreviousValue />
          <UseRefHook />
          <UseMemoHook />
          <HeavyComputation />
          <MemoizeFunction/> */}
          <Pagination/>
          {/* <AxiosFetch/> */}
          <Todo/>
        </ThemeProvider>
      </AuthProvider>
    </>
  );
}

