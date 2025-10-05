import { useState } from "react";

export const Player = ({ name, symbol, isActive }) =>{

    const [isEdited, setIsEdited] = useState(false);
    const [playerName, setPlayerName] = useState(name);

    const handleEditClick = () => {
        setIsEdited(isEdited => !isEdited);
        console.log(isEdited);
    }

    const handledNameChange = (e) => {
        setPlayerName(e.target.value);
        console.log(playerName);
    }

    return(
        <li className={isActive ? "active" : undefined}>
        <span className="player">
            { isEdited ? <input type="text" className="player-name" onChange={handledNameChange} defaultValue={playerName} /> : <span className="player-name">{playerName}</span> }
            <span className="player-symbol">{symbol}</span>
        </span>
        <button onClick={()=> handleEditClick()}>{isEdited ? "Save" : "Edit"}</button>
        </li>
    );
}