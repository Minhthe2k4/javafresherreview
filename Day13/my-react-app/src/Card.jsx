
//Use import => insert into images using  {}
import heroImage from './assets/hero.png';

function Card() {
    return (
        <div className="card">
            <img className="cardImage" alt="profilePicture" src={heroImage}></img>
            <h2 className="cardTitle">Nguyen Minh The</h2>
            <p className="cardContent">I'm a good boy</p>
        </div>
    );
}

export default Card;