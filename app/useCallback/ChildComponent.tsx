'use client';
import React from 'react';

type ChildProps = {
    onHandleClick: () => void;
  };

const ChildComponent = React.memo(({ onHandleClick }: ChildProps) => {
    console.log("childcomponent render")
    return (<button onClick={onHandleClick}>Child component button</button>)
})

ChildComponent.displayName = "ChildComponent";

export default ChildComponent;