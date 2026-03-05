//intermediate example

"use client";
import React, { useReducer } from "react";


type State = {
  name: string,
  email: string,
};

type Action =
  {
    type: "set-field"
    field: string, value: string
  }
  | { type: "reset" }

 const intialState:State = {
  name: "",
  email: "",
}
  
const FormReducerHook = () => {

 const [state, dispatch] = useReducer(reducer,intialState);

  function reducer(
    state: { type: State },
    action: { type: Action },
  ): State {
    switch (action.type) {
      case "set-field": {
        return {
          ...state,
          [action.field]: action.value
        }
      }
      case "reset": {
        return { intialState }
      }
    }
  }
 

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    return console.log("form submitted",state)
      dispatch({ type: "reset" })
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <label>name</label>
        <input value={state.name} onChange={((e) => dispatch({ type: "set-field", field: "name", value: e.target.value }))} style={{border:"2px solid black",margin:"5px",padding:"5px"}}/>
        <label>email</label>
        <input value={state.email} onChange={((e) => dispatch({ type: "set-field", field: "email", value: e.target.value }))} style={{border:"2px solid black",margin:"5px",padding:"5px"}}/>
        <button type="submit">Submit</button>
      </form>
    </>
  );
};

export default FormReducerHook;
