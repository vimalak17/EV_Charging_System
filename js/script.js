// ===============================================
// Intelligent EV Charging Network Management System
// script.js
// ===============================================

console.log("EV Charging System Loaded Successfully");

// ===============================================
// Login Function
// ===============================================

function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "") {

        alert("Please enter Username");
        return;

    }

    if (password === "") {

        alert("Please enter Password");
        return;

    }

    if (username === "admin" && password === "admin123") {

        alert("Login Successful");

        window.location.href = "dashboard.html";

    }

    else {

        alert("Invalid Username or Password");

    }

}

// ===============================================
// Reset Login Form
// ===============================================

function clearForm(){

    document.getElementById("loginForm").reset();

}

// ===============================================
// Forgot Password
// ===============================================

function forgotPassword(){

    let email = prompt("Enter your Registered Email");

    if(email==null || email==""){

        alert("Email Required");

    }

    else{

        alert("Password Reset Link Sent to\n"+email);

    }

}

// ===============================================
// Register
// ===============================================

function registerUser(){

    alert("Registration Page Coming Soon!");

}

// ===============================================
// Remember Me
// ===============================================

window.onload=function(){

    if(localStorage.getItem("username")){

        document.getElementById("username").value=
        localStorage.getItem("username");

    }

}

const remember=document.getElementById("remember");

if(remember){

    remember.addEventListener("change",function(){

        let username=document.getElementById("username").value;

        if(this.checked){

            localStorage.setItem("username",username);

        }

        else{

            localStorage.removeItem("username");

        }

    });

}

// ===============================================
// Hero Button Animation
// ===============================================

const buttons=document.querySelectorAll(".btn");

buttons.forEach(function(btn){

    btn.addEventListener("mouseover",function(){

        btn.style.transform="scale(1.05)";

    });

    btn.addEventListener("mouseout",function(){

        btn.style.transform="scale(1)";

    });

});

// ===============================================
// Navigation Active Link
// ===============================================

const currentPage=window.location.pathname.split("/").pop();

const links=document.querySelectorAll("nav ul li a");

links.forEach(function(link){

    if(link.getAttribute("href")==currentPage){

        link.style.color="#00E676";

    }

});

// ===============================================
// Welcome Alert
// ===============================================

function welcomeMessage(){

    console.log("Welcome to Intelligent EV Charging Network Management System");

}

welcomeMessage();

// ===============================================
// Current Date
// ===============================================

function showDate(){

    let today=new Date();

    console.log(today.toDateString());

}

showDate();

// ===============================================
// Current Time
// ===============================================

function showTime(){

    let now=new Date();

    console.log(now.toLocaleTimeString());

}

showTime();

// ===============================================
// Smooth Scroll
// ===============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href")).scrollIntoView({

            behavior:"smooth"

        });

    });

});

// ===============================================
// Feature Card Animation
// ===============================================

const cards=document.querySelectorAll(".card");

cards.forEach(function(card){

    card.addEventListener("mouseenter",function(){

        card.style.transform="translateY(-10px)";
        card.style.transition="0.3s";

    });

    card.addEventListener("mouseleave",function(){

        card.style.transform="translateY(0px)";

    });

});

// ===============================================
// Page Loader
// ===============================================

window.addEventListener("load",function(){

    console.log("Website Loaded Successfully");

});

// ===============================================
// Logout
// ===============================================

function logout(){

    let result=confirm("Are you sure you want to Logout?");

    if(result){

        window.location.href="login.html";

    }

}

// ===============================================
// Contact Redirect
// ===============================================

function contactSupport(){

    window.location.href="contact.html";

}

// ===============================================
// About Redirect
// ===============================================

function aboutSystem(){

    window.location.href="about.html";

}

// ===============================================
// Dashboard Redirect
// ===============================================

function openDashboard(){

    window.location.href="dashboard.html";

}

// ===============================================
// Station Redirect
// ===============================================

function openStations(){

    window.location.href="stations.html";

}

// ===============================================
// Booking Redirect
// ===============================================

function openBooking(){

    window.location.href="booking.html";

}

// ===============================================
// Payment Redirect
// ===============================================

function openPayment(){

    window.location.href="payment.html";

}

// ===============================================
// Profile Redirect
// ===============================================

function openProfile(){

    window.location.href="profile.html";

}

// ===============================================
// History Redirect
// ===============================================

function openHistory(){

    window.location.href="history.html";

}

// ===============================================
// Notification
// ===============================================

function showNotification(message){

    alert(message);

}

// Example
// showNotification("Welcome to EV Charging System");

// ===============================================
// End of File
// ===============================================