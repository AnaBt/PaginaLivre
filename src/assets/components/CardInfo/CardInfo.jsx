import "./CardInfo.css"

export default function CardInfo({cardfoto,progresso,texto}){
    return (
        <div className = "cardInfoHolder">
            <div className = "lado_direito">
            <p className={progresso === "EM PROGRESSO" ? 'verde paragrafo_info' : 'roxo paragrafo_info'}>{progresso}</p>

            <p>{texto}</p>
            <p className = "cinza termina">termina 22 dez,2025</p></div>
            <div className = "lado_esquerdo">
               {cardfoto}
            </div>
        </div>
    )
}