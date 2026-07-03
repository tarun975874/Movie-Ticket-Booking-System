// DOM - Document Object Model


const firebaseConfig = {
    apiKey: "AIzaSyAXqJELS8MzSl-mrtmpUCb1RgipxaqfilA",
    authDomain: "movie-ticket-booking-sys-eced9.firebaseapp.com",
    databaseURL: "https://movie-ticket-booking-sys-eced9-default-rtdb.firebaseio.com",
    projectId: "movie-ticket-booking-sys-eced9",
    storageBucket: "movie-ticket-booking-sys-eced9.appspot.com",
    messagingSenderId: "327243305524",
    appId: "1:327243305524:web:57e71247924e4f51aab061"
  };


firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const database = firebase.database();

document.addEventListener("DOMContentLoaded", () => {
    const registerBtn = document.getElementById("register-btn")
    const loginBtn = document.getElementById("login-btn");

    registerBtn.addEventListener("click", () => {
        const name = document.getElementById("user-name").value;
        const email = document.getElementById("user-email").value;
        const password = document.getElementById("user-password").value;

        if ( !email || !password ) {
            alert("Please enter email and password!");
            return;
        }

        localStorage.setItem("user_name", name);
        localStorage.setItem("email", email);

        auth.createUserWithEmailAndPassword(email,password)
            .then(userCredential => {
                alert("Registration successful! Welcome, " + userCredential.user.email);
                window.location.href = "event_selection.html";
            })
            .catch(error => {
                alert(error.message);
            });
    });


    loginBtn.addEventListener("click", () => {
        const name = document.getElementById("user-name").value;
        const email = document.getElementById("user-email").value;
        const password = document.getElementById("user-password").value;

        if ( !email || !password ) {
            alert("Please enter email and password!");
            return;
        }

        localStorage.setItem("user_name", name);
        localStorage.setItem("email", email);

        auth.signInWithEmailAndPassword(email,password)
            .then(userCredential => {
                alert("Login successful! Welcome back, " + userCredential.user.email);
                window.location.href = "event_selection.html";
            })
            .catch(error => {
                alert(error.message);
            });
    })
});