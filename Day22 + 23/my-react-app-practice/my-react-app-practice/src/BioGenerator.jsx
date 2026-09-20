import { useState } from "react";

function BioGenerator() {

    const [bio, setBio] = useState({ name: "", age: 0, hobby: "" })

    const updateName = (event) => {
        setBio(bio => (
            { ...bio, name: event.target.value }
        ))
    }

    const updateAge = (event) => {
        setBio(bio => (
            { ...bio, age: event.target.value }
        ))
    }

    const updateHobby = (event) => {
        setBio(bio => (
            { ...bio, hobby: event.target.value }
        ))
    }


    return (
        <>
            <label htmlFor="name">Ten</label>
            <input type="text" id="name" value={bio.name} onChange={updateName}></input>
            <label htmlFor="age">Tuoi</label>
            <input type="text" id="age" value={bio.age} onChange={updateAge}></input>
            <label htmlFor="hobby">So thich</label>
            <input type="text" id="hobby" value={bio.hobby} onChange={updateHobby}></input>

            <p>Xin chao, toi ten la {bio.name}, nam nay toi {bio.age} va toi rat thich {bio.hobby}</p>
        </>
    );
}

export default BioGenerator;