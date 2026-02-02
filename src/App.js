
import React, { useState } from 'react';
import Counter from './components/Counter';
import UserProfile from './components/UserProfile';

function App() {
  
  const [user] = useState({
    id: 1,
    username: "meriemboughattas",
    age: 20,
    contact: "meriemboughattasif25@gmail.com"
  });

  return (
    <div className="App">
      <h1>React Debugging Checkpoint</h1>
      
      <Counter />

      
      <UserProfile 
        name={user.username} 
        age={user.age} 
        email={user.contact} 
      />
    </div>
  );
}

export default App;