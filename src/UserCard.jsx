function UserCard(){
    const name = "Rabia";
    const age = 25;
    const  job ="Software Engineering";
    const city = "Lahore";
    return (
        <div>
            <h1>
                My Name is {name}
            </h1>
            <p>
                My Age is {age}
            </p>
            <p>
                i Lived in{city} , doing job of {job}
            </p>
        </div>
    )
}
export default UserCard;
