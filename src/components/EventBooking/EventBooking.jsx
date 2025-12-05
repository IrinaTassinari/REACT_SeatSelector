import { useState } from "react";
import EventDetails from "../EventDetails/EventDetails"
import SeatSelector from "../SeatSelector/SeatSelector"

function EventBooking({}) {
    const [selectedSeats, setSelectedSeats] = useState([])
    const seats = [
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10],
      [1,2,3,4,5,6,7,8,9,10]
  ]




    // Функция переключения места (выбрать / отменить выбор)
  function onToggleSeat(rowIndex, seat) {
    
    setSelectedSeats((prevSelectedSeats) => {
      const exists = prevSelectedSeats.some((s) => s.row === rowIndex && s.seat === seat ) //проверяем выбрано ли это место

      if(exists){//удаляем место из массива
        return prevSelectedSeats.filter((s) => !(s.row === rowIndex && s.seat === seat))
        // prevSelectedSeats.filter((s) => (s.row === rowIndex && s.seat === seat) ? false : true) //----same same
      } 
        return [...prevSelectedSeats, {row: rowIndex, seat} ] // это else
      

      // return(
      // prevSelectedSeats.includes(seat) //значение из элемента массива // Если место уже выбрано, то удаляем его
      //   ? prevSelectedSeats.filter((s) => s !== seat)
      //   : [...prevSelectedSeats, seat] // Если место не выбрано, добавляем в список
      //SelectedSeats = [], он содержит ряд и место
      //setSelectedSeats принимает функцию, чтобы гарантировать, что мы работаем с актуальным значением prevSelectedSeats
      //prevSelectedSeats - все места которые уже были выбраны плюс новое выбранное место
      //prevSelectedSeats.includes(seat) говорит true or false
      // )

  });
  }

    return(
       <div>
        <EventDetails eventName='Concert' eventDate='01.01.2026' eventLocation='Berlin'/>
        <SeatSelector seats={seats} selectedSeats={selectedSeats} onToggleSeat={onToggleSeat}/>
       </div>
    )
}
export default EventBooking