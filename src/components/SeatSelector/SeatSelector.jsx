import style from "./SeatSelector.module.css";

function SeatSelector({ seats, selectedSeats, onToggleSeat }) {
  console.log(style.seat_btn);
  return (
    <div className={style.btn_container}>
        {/* перебираем ряды */}
      {seats.map((row, rowIndex) => (
        <div key={rowIndex} className={style.seat_row}>
            <span>{rowIndex +1}</span> 
            {/* перебираем места внутри ряда */}
            {row.map((seat) => {
                const isSelected = selectedSeats.some((s) => s.row === rowIndex && s.seat === seat )

                 return (
                    <button
                    className={style.seat_btn + ` ${isSelected ? style.selected : ""}`}
                    key={seat}
                    onClick={() => onToggleSeat(rowIndex,seat)}
                     > {seat}
                    </button>
                 );
            })}
        </div>

      

        // return(
        //     <button className={ `${style.seat_btn } ${isSelected ? style.selected : ''}`} key={seat} onClick={() => onToggleSeat(seat)}> {seat} </button>
        // )

       
      ))}
    </div>
  );
}
export default SeatSelector;
