//import React, { useEffect, useState } from "react";


// 1. Define the type of each user object
//interface User {
  //id: number;
  //name: string;
  //email: string;
  //phone: string;
  // Add more fields as needed
//}

// 2. Component
//const UsersList: React.FC = () => {
  // 3. Type the users array with 'User[]'
  //const [users, setUsers] = useState<User[]>([]);

  // 4. useEffect to fetch users on mount
  //useEffect(() => {
    //fetch("https://jsonplaceholder.typicode.com/users")
      //.then((res) => res.json())
      //.then((data: User[]) => setUsers(data))
      //.catch((error) => console.error("Error fetching users:", error));
  //}, []);

  // 5. Render users
  //return (
    //<div>
      //<h2>User List</h2>
      //<ul>
        //{users.map((user) => (
          //<li key={user.id}>
            //{user.name}  {user.email}
           // {user.phone}
          //</li>
        //))}
      //</ul>
    //</div>
  //);
//};

//
//export default UsersList;


//import React, { useState, useEffect } from "react";

//const UserList: React.FC = () => {
  //const [count, setCount] = useState<number>(0);

  // 🔁 This useEffect runs after **every render**
  //useEffect(() => {
   // console.log("🔁 useEffect runs after every render ");
  //},[]);

  //return (
    //<div style={{ padding: "2rem" }}>
      //<h2>No Dependency Array Example</h2>
      //<p>Count: {count}</p>
      //<button onClick={() => setCount((prev) => prev + 1)}>
        //Click me
      //</button>
    //</div>
  //);
//};

//export default UserList;


//import React, { useState, useEffect } from "react";

//const UserList: React.FC = () => {
 // const [name, setName] = useState<string>("maryam");
  //const [age, setAge] = useState<number>(25);

  // 🔁 This effect runs only when `name` changes
  //useEffect(() => {
    //console.log(`Name changed: ${name}`);
  //}, [name]); // ← single dependency

  //return (
    //<div style={{ padding: "2rem" }}>
      //<h2>useEffect with Single Dependency</h2>

      //<div>
        //<label>Name: </label>
        //<input
          //value={name}
          //onChange={(e) => setName(e.target.value)}
          //placeholder="Enter name"
        ///>
      //</div>

      //<div style={{ marginTop: "1rem" }}>
        //<label>Age: </label>
        //<input
          //type="number"
          //value={age}
          //onChange={(e) => setAge(Number(e.target.value))}
          //placeholder="Enter age"
        ///>
      //</div>

      //<p style={{ marginTop: "1rem" }}>
        //Name: {name}, Age: {age}
     // </p>
    //</div>
  //);
//};

//export default UserList;

import React, { useState, useEffect } from "react";



const person = {
  name:"maryam",
  age: 20,
  email:"maryanartan6@gmail.com"
};
  


const UserList: React.FC = () => {
  const [width, setWidth] = useState<number>(window.innerWidth);
  const [height, setHeight] = useState<number>(window.innerHeight);

  // ⛓️ Attach event listener once on mount
  useEffect(() => {
    const handleResize = () => {
      setWidth(window.innerWidth);
      setHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    // 🧹 Clean up on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 🧠 This effect logs width/height when either changes
  useEffect(() => {
    console.log(`📐 Size changed → Width: ${width}, Height: ${height}`);
  }, [width, height]);

  // 🔘 Button click handler

 function add(a: number, b: number): number {
return a + b;	
}	

function joinFirstNameAndLastName(firstName: string, lastName: string): void {
   console.log (firstName + " " + lastName)
  
}	
     
     
    


  return (
    <div style={{ padding: "2rem" }}>
      <p>Width: {width}px</p>
      <p>Height: {height}px</p>
      <button onClick={() => setWidth(width + 10)}>Increase Width</button>{" "}
      <br />
      <button onClick={() => setHeight(height + 10)}>Increase Height</button>
      <br />
     {person.name} <br />
     {person.age} <br />
     {person.email} <br />
    
    </div>
  );
};

export default UserList;




