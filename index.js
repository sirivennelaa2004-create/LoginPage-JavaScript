
function login() {
      const username = document.getElementById("username").value;
      const email = document.getElementById("email").value;

      console.log("Username:", username);
      console.log("Email:", email);

      if (username === "" || email === "") {
        console.log("Please fill all fields");
      } else {
        console.log("Login successful");
      }
    }