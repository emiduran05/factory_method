function ArgentinaCard({ sticker }){

    return(

        <div className="card argentina">

            <img src={sticker.image} />

            <div className="card_info">
                <b><h2>{sticker.playerName}</h2></b>
                <span>{sticker.extra}</span>
            </div>
           

            <div className="card_info">
            <span>{sticker.team}</span>

            </div>


        </div>
    )
}

export default ArgentinaCard;