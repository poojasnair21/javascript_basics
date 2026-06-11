//one
function helloone()
{
    console.log("hi from one");
}helloone();
//two
var hellotwo=function()
{
     console.log("hi from two");
}
hellotwo();
//three
var hellofour=()=>
{
     console.log("hi from three");
}
hellofour();

//pass param
function add(a, b)
{
var c=a+b;
return c;
}
var sum=add(10,20);
console.log(sum);

//import function
import {printage} from '../helper/helperfile.js'
printage();

