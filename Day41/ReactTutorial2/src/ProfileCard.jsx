import z from "zod"; //The library to replace prop-types

// function ProfileCard(props) {
// Use props as an object is called dot notation
// In javascipt, it is common to use destructuring

// Destructuring props
// like this const {name, age, isMember} = props
function ProfileCard({name, age, isMember, hobbies, onHobbyClick}) {

    // Validate the props
    const validatedProps = profileCardSchema.safeParse({name, age, isMember, hobbies, onHobbyClick}); 

    if(!validatedProps.success) {
        validatedProps.error.issues.forEach(err => {
            console.error("Prop " + err.path + ": " + "Expect " + err.expected + " but get " + err.received);
        });
    }

    return(
        <div>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            {/* <p>Number: {props.num}</p> */}
            <p>Membership: {isMember ? "Active member" : "Guest"}</p>
            <p>Hobbies</p>
            <ul>
                {
                    //Use map() to iterate over the array and return a new array of JSX elements
                    //The key prop is used to identify each element in the array
                    //The index prop is used to identify the index of each element in the array
                    hobbies.map((hobby, index) => {
                        return <li key={index} onClick={() => onHobbyClick(hobby)}>{hobby}</li>;
                    })

                    //Muon su dung duoc forEach buoc phai tao 1 mang rong de luu no, vi forEach no chi tra gia tri chu khong co tinh nang gom 
                    //du lieu lai, nen khi tra het du lieu, ket qua cuoi cung luon luon la undefined
                    // const list = [];
                    // hobbies.forEach((hobby, index) => {
                    //     list.push(<li key = {index}>{hobby}</li>);
                    // });
                    // return list;
                }
            </ul>
        </div>
    );
}

// Define the schema for the props
const profileCardSchema = z.object({
    name: z.string(),
    age: z.number(),
    isMember: z.boolean(),
    hobbies: z.array(z.string()),
    onHobbyClick: z.function().optional()
});

export default ProfileCard;
    