import {useState} from 'react';
function LikeButton(){
    const [count , setCount] = useState(0);
function HandleClick(){
    setCount(count+1);

}
function reset(){
    setCount(0);
}
return (
    <div>
        <button onClick = {HandleClick}> ❤️  </button>
        <h1>{count}</h1>
        <button onClick = {reset}> Reset</button>
    </div>
)
}
export default LikeButton;