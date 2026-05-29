function DefaultCard({ sticker }){

    return(

        <div className="card">

            <img src={sticker.image} />

            <h2>{sticker.playerName}</h2>

            <p>{sticker.position}</p>

            <h3>{sticker.country}</h3>

        </div>
    )
}

export default DefaultCard;