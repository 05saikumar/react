function Users(){
    const usersData = ["sai","dhanu", "bunty"]
    return (
        <>
        <ul>
            {usersData.map(user => (
                <li key={user}>{user}</li>
            ))}
        </ul>
        </>
    )

}
export default Users