import "./card2.css";
export default function Card2({ content, img }) {
  return (
    <div className="CardContainer2 aumentar">
      <div className="CardDiv12">
        <img src={img}></img>
      </div>
      <div className="CardDiv22">{content}</div>
    </div>
  );
}
