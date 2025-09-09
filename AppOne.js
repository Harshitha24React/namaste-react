import React from "react";
import ReactDOM from "react-dom/client";

const headingOne=React.createElement("h1",{id:"heading"},"Namaste React from React");
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(headingOne);

const headingJSX=<h1 id="headingOne">Namaste React from JSX</h1>
root.render(headingJSX);

//--------------------------------------------------------------------------
// const HeadingJSXTwo=()=><h1>Namaste React for Functional Component Two</h1>
// root.render(<HeadingJSXTwo/>);

// const HeadingJSXOne=()=>{
//     return <h1>Namaste React for Functional Component One</h1>   
// };
//root.render(<HeadingJSXOne/>);

//--------------------------------------------------------------------------
// React Compoents:
const HeadingJSXTwo=()=><h1>Namaste React for Functional Component Two</h1>;
const HeadingJSXThree=function(){
    return(<div>
        <h1>I'm inside HeadingJSXThree</h1>
    </div>)
}
const data=1000;
const HeadingJSXOne=()=>(
    <div>
            <h1>Namaste React for Functional Component One</h1> 
            <HeadingJSXTwo/>
            <HeadingJSXTwo></HeadingJSXTwo>
            {HeadingJSXThree()}
            <h1>{data}</h1>
            {100+200}
    </div>
);
root.render(<HeadingJSXOne/>);

