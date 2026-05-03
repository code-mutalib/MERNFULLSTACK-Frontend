import React from 'react'

const Switch = ({status}) => {
     //const status = "loading";

  let content;
   switch (status) {
    case "loading":
      content = <p>Loading...</p>;
      break;
    case "success":
      content = <p>Data Loaded Successfully ✅</p>;
      break;
    case "error":
      content = <p>Error Loading Data ❌</p>;
      break;
    default:
      content = <p>Unknown Status</p>;
  }

  return <div>{content}</div>;
}

export default Switch



 

