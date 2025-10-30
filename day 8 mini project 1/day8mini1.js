function generateUsername(firstName, lastName) {
  const firstPart = firstName.slice(0, 3).toLowerCase();
  const lastPart = lastName.slice(0, 3).toLowerCase();

  const randomNumber = Math.floor(Math.random() * 900) + 100;

  const username = firstPart + lastPart + randomNumber;

  console.log("Generated Username:", username);
  return username;
}

generateUsername("Sureka", "Chinnadurai"); 