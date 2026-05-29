import ArgentinaCard from "../cards/ArgentinaCard";
import BrazilCard from "../cards/BrazilCard";
import FranceCard from "../cards/FranceCard";
import DefaultCard from "../cards/DefaultCard";

function CardFactory({ sticker }) {

    switch(sticker.country){

        case "Argentina":
            return <ArgentinaCard sticker={sticker} />

        case "Brazil":
            return <BrazilCard sticker={sticker} />

        case "France":
            return <FranceCard sticker={sticker} />

        default:
            return <DefaultCard sticker={sticker} />
    }
}

export default CardFactory;