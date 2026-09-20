function ProfilePicture() {
    const imgUrl = './src/assets/hero.png';

    const handleClick = (e) => {
        e.target.style.display = "none";
    }

    return (
        <img src={imgUrl} alt="profile picture" onClick={(e) => handleClick(e)}></img>
    );
}

export default ProfilePicture;