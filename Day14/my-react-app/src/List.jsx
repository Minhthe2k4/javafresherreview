import PropTypes from 'prop-types';

function List({ category = "Unknown", items = [] }) {

    // const fruits = ["apple", "orange", "banana", "coconut"];
    // Array of objects
    // const fruits = [
    //     {
    //         id: 1,
    //         name: "apple",
    //         quantity: 5
    //     },
    //     {
    //         id: 2,
    //         name: "orange",
    //         quantity: 3
    //     },
    //     {
    //         id: 3,
    //         name: "banana",
    //         quantity: 7
    //     },
    //     {
    //         id: 4,
    //         name: "coconut",
    //         quantity: 2
    //     },
    // ]

    //Sort fruits by name (alphabetical order)
    //If we want to sort reversely, swap b and a => fruits.sort((a, b) => b.name.localeCompare(a.name));
    // fruits.sort((a, b) => a.name.localeCompare(b.name));


    //Sort by calories
    // fruits.sort((a, b) => a.quantity - b.quantity); //ascending order, descending order => swap b and a


    //filter fruits by quantity (less than 5)
    // const lowCaloriesFruits = fruits.filter(fruit => fruit.quantity <= 3);


    //when there are many objects containing id, we need to add key to the list items to avoid error
    // const listItems = fruits.map(fruit => <li key={fruit.id}>{fruit.name} : {fruit.quantity}</li>)

    // return (<ul>
    //     {listItems}
    // </ul>)

    //Export the list suitable for low calories
    // const lowCaloriesListItems = lowCaloriesFruits.map(fruit => <li key={fruit.id}>{fruit.name} : {fruit.quantity}</li>)
    // return (<ul>
    //     {lowCaloriesListItems}
    // </ul>)



    const listElements = items.map(item => <li key={item.id}>{item.name} : {item.quantity}</li>);

    return (
        <>
            <h3 className="list-category">{category}</h3>
            <ul className="list-items">{listElements}</ul>
        </>
    );

}

//arrayOf contains objects => use shape to check the type of each object in the array
//shape accepts an object with the properties we expect in each object
List.propTypes = {
    category: PropTypes.string,
    items: PropTypes.arrayOf(PropTypes.shape({
        id: PropTypes.number,
        name: PropTypes.string,
        quantity: PropTypes.number
    }))
}

export default List;