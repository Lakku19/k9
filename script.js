document.getElementById("registrationForm").addEventListener("submit", function(event){

    event.preventDefault();

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const fatherName = document.getElementById("fatherName").value.trim();
    const motherName = document.getElementById("motherName").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const education = document.getElementById("education").value.trim();

    if(
        firstName==="" ||
        lastName==="" ||
        fatherName==="" ||
        motherName==="" ||
        dob==="" ||
        gender==="" ||
        email==="" ||
        education==="")
    {
        alert("Please fill all the fields.");
        return;
    }

    alert(
`Registration Successful!

First Name: ${firstName}
Last Name: ${lastName}
Father's Name: ${fatherName}
Mother's Name: ${motherName}
DOB: ${dob}
Gender: ${gender}
Email: ${email}
Educational Details: ${education}`
    );

    document.getElementById("registrationForm").reset();

});