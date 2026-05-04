// ======================================
// API RESPONSE OBJECT
// ======================================

const response = {
  status: 200,

  data: {
    user: {
      id: 42,

      name: "Maya Sharma",

      role: "admin",

      address: {
        city: "Chennai",
        country: "India"
      },

      skills: ["JS", "Python", "Docker"],

      lastLogin: null
    }
  }
};


// ======================================
// NESTED DESTRUCTURING
// ======================================

// extracting everything in ONE statement

const {
  data: {
    user: {
      id,

      name: userName,

      address: {
        city,
        country
      },

      skills: [skill1, skill2],

      lastLogin = "N/A"
    }
  }
} = response;


// ======================================
// LOG EXTRACTED VALUES
// ======================================

console.log("===== EXTRACTED VALUES =====");

console.log(id);

console.log(userName);

console.log(city);

console.log(country);

console.log(skill1);

console.log(skill2);

console.log(lastLogin);


// ======================================
// FUNCTION PARAMETER DESTRUCTURING
// ======================================

function processUser({
  id,

  name,

  address: {
    city
  },

  skills: [first, ...rest]

}) {

  return `User #${id} — ${name} — ${city} — Primary: ${first} — Others: ${rest.join(", ")}`;
}


// ======================================
// FUNCTION CALL
// ======================================

console.log("===== PROCESS USER =====");

console.log(processUser(response.data.user));


// ======================================
// SPREAD OPERATOR
// ======================================

// creating copy WITHOUT mutating original

const updatedUser = {

  ...response.data.user,

  lastLogin: new Date().toISOString()

};


// ======================================
// IMMUTABILITY CHECK
// ======================================

console.log("===== ORIGINAL USER =====");

console.log(response.data.user);

console.log("===== COPIED USER =====");

console.log(updatedUser);


// ======================================
// ARRAY OF USERS
// ======================================

const users = [

  {
    name: "Vivaan",

    address: {
      city: "Chennai"
    }
  },

  {
    name: "Advika",

    address: {
      city: "Bangalore"
    }
  },

  {
    name: "Myra",

    address: {
      city: "Hyderabad"
    }
  }

];


// ======================================
// MAP + DESTRUCTURING
// ======================================

const userCards = users.map(

  ({ name, address: { city } }) => `${name} (${city})`

);


// ======================================
// FINAL OUTPUT
// ======================================

console.log("===== USER CARDS =====");

console.log(userCards);