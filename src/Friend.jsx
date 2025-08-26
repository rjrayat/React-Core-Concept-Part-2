export default function Friend (friend){


const {name, email} = friend.friend;
        const style ={
            border:"2px solid purple",
            marginTop:"10px",
            borderRadius: "10px",
            padding: "10px"
        }
    return(
        <div style={style}>
            <h4>Name : {name} </h4>
            <p>Email : {email}</p>
        </div>
    )
}