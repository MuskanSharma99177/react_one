// const { createElement } = require("react");

// make a variable of type object name as React
const React={
    createElement:function(tag,styles,child){
        const element=document.createElement(tag);
        element.innerHTML=child;
        for( let key in styles){
        element.style[key]=styles[key];
        }
        return element;
    }
}
//create element by using js DOM
// const header1=document.createElement('h1');
// header1.innerHTML="Hello coder.... its khushi sharma here";
// header1.style.backgroundColor="yellow";
// header1.style.color="brown";
// header1.style.fontSize="35px";
// const header2= document.createElement('h2');
// header2.innerHTML="how are you!!";
// header2.style.backgroundColor="black";
// header2.style.color="pink";
// header2.style.fontSize="25px";
// select div element of html page
const obj=document.getElementById('root');
// obj.append(header1);
// obj.append(header2);

// const div1= document.createElement('div');
// div1.style.height="40px";
// div1.style.width="30%";
// div1.innerHTML="I am DIV tag";
// div1.style.padding="80px 40px 40px 40px";
// div1.style.border=" 2px solid black";
// div1.style.backgroundColor="yellow";

// obj.append(div1);

const header3=React.createElement('h1',{backgroundColor:"yellow",color:"black",fontSize:"30px"},"its heading 3");
const header4=React.createElement('h2',{backgroundColor:"pink",color:"blue",fontSize:"25px"},"its heading4");
obj.append(header3);
obj.append(header4);
