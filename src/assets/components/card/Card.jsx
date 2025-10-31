import CardInfo from "../CardInfo/CardInfo"
import "./card.css"
export default function Card ({texto,desc,content}) {
    return(
        <div className = "CardContainer aumentar">
        <div className = "CardDiv1">
            <h2>{texto}</h2>
            <p className="cinza">{desc}</p>
        </div>
        <div className = "CardDiv2">
        {content}
        </div>
         </div>
    )
}