function EventDetails({eventName, eventDate, eventLocation}){
    return(
        <div>
            <h2>{eventName}</h2>
            <p>{eventDate}</p>
            <p>{eventLocation}</p>
        </div>
    )
}
export default EventDetails