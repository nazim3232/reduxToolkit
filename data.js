import axios from "axios";


let user =[];
function showAlldata()
{
    console.log('\n\n\n');
    user.forEach(x=>console.log(x.role));
    console.log('\n\n');
}
async function getData()
{
    const {data } = await axios.get("http://localhost:5000/employees");
    data.forEach(x=>user.push(x));
    showAlldata();
    } 

    
getData();




  console.log("This is the put request in here : ");
  

