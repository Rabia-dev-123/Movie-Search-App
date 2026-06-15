// import UserCard from "./UserCard"
// import ProductCard from "./productCard"
// import {useState , useEffect} from "react"
// import Likebutton from "./LikeButton" 
// import SearchBar from "./searchBAr";
// import TaskList from "./TaskList";
// import todo from "./Todo";
// import ToDo from "./Todo";
// import Practice from "./prac";
// import UserFetcher from "./UserFetcher";
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import NotFound from "./pages/NotFound"
import MovieDetail from "./pages/MovieDetail"
import NavBar from "./component/Navbar"
function App(){

//   const fruits = ["apple" , "bnana", "orange"];
//   const [count , setCount] = useState(0);
//   const [ name , setName] = useState("");
//   const [email , setEmail] = useState("");
//   const [isVisible , setIsVisible] = useState(false);
//   const [text , setText] = useState("");
//   const [sumbited , setSumbited]= useState("");
//   function HandleClick(){
//     setCount(count + 1);
//     console.log(count);
//   }
//   function HandleVisibility(){
//     setIsVisible(!isVisible);
//   }
// function HandleChange(event){
//   setName(event.target.value);
 
// }
// function HandleSubmit() {
//   setSubmitted({ name, email });
//   setName("");
//   setEmail("");
// }
//     useEffect(() => {
//       console.log("Count changed to:", count)
//     }, [count])
   return (
  <>
    <NavBar/>
  <Routes>
    <Route path = "/" element = {<Home/>}/>
    <Route path = "/movie/:imdbID" element = {<MovieDetail/>}/>
    <Route path = "*" element = {<NotFound/>}/>
  </Routes>

    {/* <UserFetcher/>
 <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
 <h1>Hello WOrld {name}</h1>
  <UserCard/>
<ToDo/>
<Practice/>
  <ProductCard productname = "beauty cream" price = {2000} category = "skincare"/>  
  <h1>
    Count : {count}
  </h1>
  <button onClick = {HandleClick}> Click Me </button>
  <button onClick={() => setName("ALi")}> set Name</button>
        <button onClick={() => setName("Ahmed")}>Change Name</button>
<button onClick={HandleVisibility}> {isVisible ? "Hide" : "Show"} </button>
{isVisible &&(
  <ul>
    <li>
      Home
    </li>
     <li>
      class
    </li>
     <li>
      about
    </li>
  </ul>
)}
<Likebutton/>

<input value = {name} onChange = {HandleChange} placeholder="Enter Name"/>
<input value = {email} onChange = {e =>  setEmail(event.target.value) } placeholder="Enter Email"/>

<button onClick = {HandleSubmit}>Submit</button>
<p>Sumbitted TExt :{name}</p>
<p>Sumbitted TExt :{email}</p>
 <SearchBar/>

<ul>
  {fruits.map((fruit, index)=> (
    <li key = {index}>
      {fruit}
    </li>
  ))}
</ul> */}

  </>
   )
}
export default App;
