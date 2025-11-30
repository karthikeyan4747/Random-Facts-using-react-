import { useState } from "react";

export default function app(){
  const [fact,setFact] = useState("");
  const [loading, setLoading] = useState(false);
  const [error,setError] = useState("");
  const [favourite,setFavourite] = useState([]);
  

  async function Fetchdata(){
      setLoading("loading...");
      setError("");

      try{
        const res= await fetch("https://uselessfacts.jsph.pl/random.json?language=en");
        if(!res.ok) throw new error("Bad response Alu!!!")
        const data = await res.json();
        setFact(data.text);
      }catch(err){
        setError("Error Loading Data")
      }finally{
        setLoading(false)
      }
  }

  function addfavourites(){
    if(!fact) return;
    if(favourite.includes(fact)) return;
    setFavourite((old)=>[fact,...old]);
    }

  function removefavourites(index){
      setFavourite((old)=>old.filter((_,i)=>i!==index))
  }

  return(
    <div>
      <h1 style={{color:"#eee"}}>Random Facts </h1>
      <div>
        <button className="btn" onClick={Fetchdata} >Get Fact</button>
        <button className="btn" onClick={addfavourites} disable={!fact} >Add to favourite</button>

        {loading && <p style={{color:"#eee"}}>Fact Loading LIL BRO</p>}
        {error && <p style={{color:"#eee"}}>Error while loading Lil bro</p>}
        {!loading && !error && fact && <h2 style={{color:"#eee"}}>{fact}</h2>}
        {!loading && !error && !fact && <h2 style={{color:"#eee"}}>Click on get Facts Lil bro</h2>}

        <h2 style={{color:"#eee",transition :0.3}}>Favourite Facts</h2>
        
        {favourite.length === 0 ? (
          <p style={{color:"#c9c9c9ff"}}>No Favourites yet</p>
        ):(
          <ul>
            {favourite.map((f,i)=>(
              <li key={i}>{f}
              <button className="btn" onClick={() => removefavourites(i)}>Remove</button>
              </li>
            ))}
          </ul>
          
        )}
      </div>
    </div>
  )
}