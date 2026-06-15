import {useNavigate , useParams} from "react-router-dom"
function NotFound(){
    const navigate = useNavigate()
    return(
        <div>
            <h1>404 - Page Not Found</h1>
         <button onClick = {() => navigate(-1)}>Back</button>

        </div>
    )
}
export default NotFound;