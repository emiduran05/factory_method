import { useQuery, gql } from "@apollo/client";
import { useEffect, useState } from "react";
import CardFactory from "./factory/CardFactory";

const GET_PLAYERS = gql`

query GetPlayers($country:String){

  stickersByCountry(country:$country){

    id
    playerName
    country
    position
    image
    extra
    team
  }
}
`;

function App() {

    const [country, setCountry] = useState("Argentina");

    const { loading, error, data, refetch } = useQuery(
        GET_PLAYERS,
        {
            variables: { country }
        }
    );

    useEffect(() => {

        refetch({ country });

    }, [country]);

    if (loading) return <h1>Loading...</h1>

    if (error) {
        console.log(error);
        return <p>{error.message}</p>;
    }

    return (

<div className={`container ${country === "Argentina" ? "arg" : country == "Brazil" ? "bra" : "fra"}`}>
            {country == "Argentina" ? <div className="container_info">
                <h1 className={`${country === "Argentina" ? "arg" : country == "Brazil" ? "bra" : "fra"}`} >WE ARE</h1>
                <h2 className="subtitle">ARGENTINA</h2>



                <div className="seleccion">
                    <img src="Flag_of_Argentina.svg" alt="" />
                    <p>Asociacion del Futbol Argentino</p>
                </div>

                <select onChange={(e) => setCountry(e.target.value)}>

                    <option>Argentina</option>
                    <option>Brazil</option>
                    <option>France</option>

                </select>
            </div> : country == "Brazil" ? <div className="container_info">
                <h1>WE ARE</h1>
                <h2 className="subtitle" style={{color: "#E1AD08"}}>BRAZIL</h2>



                <div className="seleccion">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/0/05/Flag_of_Brazil.svg" alt="" />
                    <p style={{color: "#fff"}}>Confederação Brasileira de Futebol</p>
                </div>

                <select onChange={(e) => setCountry(e.target.value)}>

                    <option>Argentina</option>
                    <option>Brazil</option>
                    <option>France</option>

                </select>
            </div> : <div className="container_info">
                <h1 style={{color: "#28347C"}}>WE ARE</h1>
                <h2 className="subtitle" style={{color: "red"}}>FRANCE</h2>



                <div className="seleccion">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/c/c3/Flag_of_France.svg" alt="" />
                    <p>Équipe de France de football</p>
                </div>

                <select onChange={(e) => setCountry(e.target.value)}>

                    <option>Argentina</option>
                    <option>Brazil</option>
                    <option>France</option>

                </select>
            </div> }

            
            



            <div className="cards">

                {
                    data.stickersByCountry.map((sticker) => (
                        <CardFactory
                            key={sticker.id}
                            sticker={sticker}
                        />
                    ))
                }

            </div>

        </div>
    )
}

export default App