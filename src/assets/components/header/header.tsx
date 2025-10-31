import "./header.css"
 export default function Header(){
    return(
         <header >
         <div className="cabecalho">
            <h2>Descubra o mundo da Segurança</h2>
             <p>Aprenda sobre Criptografia , Blockchains , Leis de<br></br> segurança online apenas com seu celular</p>
             <div className = "cabecalho_logos">
                 <img src = "./playstore.png"></img>
                 <img src = "./apple.png" ></img>
            </div>
            
        </div>
      <img className = "lockSide"src = "./iconeLockSide.png"></img>
      <img className = "lockSide2"src = "./iconeLockSide2.png"></img>
      <img className = "lock"src = "./iconeLock.png"></img>
      <img className = "bgfooter"src = "./header.png"></img>
     
      </header>
    )
  }
    
   
  
  