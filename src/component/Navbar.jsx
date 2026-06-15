import {Link} from "react-router-dom";
function NavBar(){
    return (
        <nav navStyle = {{
             backgroundColor: "#222",
      padding: "14px 24px",
      display: "flex",
      alignItems: "center",
      gap: "16px"
        }} >
<Link to="/" style ={{color: "white", textDecoration: "none", fontWeight: "bold", fontSize: "18px"}}>Movie Search</Link>
        </nav>
    )
}export default NavBar;