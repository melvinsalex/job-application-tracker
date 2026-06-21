const fruitlist = ['apple', 'banana', 'cherry'];

function ApplicationTable() {
    return (
         <ul>
      {fruitlist.map(fruit => 
        <li key={fruit}>{fruit}</li>
      )}
    </ul>
    )
}

export default ApplicationTable;