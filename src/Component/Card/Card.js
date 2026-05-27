  import './Cardonly.css';
  function Card({children ,id}){
    return(
        <div id={id}>
            {children}
        </div>
    );
}

export default Card;