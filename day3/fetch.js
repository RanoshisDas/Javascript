async function fetchUsers() {
  try {
    let response = await fetch("https://ranoshisdas.me/");

    let data = await response.status;
    console.log("Response Code:", data);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

fetchUsers();
