import {useState} from "react";
function SearchBar(){
      const [text , setText] = useState("");
  const [sumbited , setSumbited]= useState("");
    function HandleChange(event){
  setText(event.target.value);
 
}
function HandleSubmit() {
    if(text === ""){
        alert("Please Enter the text");
        return;
    }
    else{ 
  setSumbited(text);
  setText("");
    }

}
    return (
        <div>
<input value = {text} onChange = {HandleChange} placeholder = "Search..."/>
<button onClick = {HandleSubmit}>Submit</button>
<p>Sumbitted TExt :{sumbited}</p>

        </div>
    )
}
export default SearchBar;