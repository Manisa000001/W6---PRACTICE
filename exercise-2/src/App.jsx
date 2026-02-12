import React from "react";

export const vinhData = {
  firstName: "Vinh",
  lastName: "Hoang Nhu",
  title: "PN Training Manager",
};

export const myData = {
  firstName: "My",
  lastName: "Ngo",
  title: "PN Trainer",
};

// TODO Edit the User component code to be able to display DIFFERENT users !
export function User() {
  return (
    <div id="user" data-testid="user">
      <h2>{vinhData.firstName} {vinhData.lastName}</h2>
      <p>{vinhData.title}</p>
    </div>
  );
}

export function User2() {
  return (
    <div id="user2" data-testid="user2">
      <h2>{myData.firstName} {myData.lastName}</h2>
      <p>{myData.title}</p>
    </div>
  );
}

function App() {
  return (
    <div id="app">
      <h1>PNV React Team !!</h1>
      <p>Here are some PNV React masters, do you know them?</p>
      <User data={vinhData} />
      <User2 data={myData} />
    </div>
  );
}

export default App;
