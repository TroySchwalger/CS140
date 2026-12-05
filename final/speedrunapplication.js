document.getElementById('speedrunForm').addEventListener('submit',function(event) {
    event.preventDefault();
    //alert("Form submitted");

    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const submission = document.getElementById('submission').value;
    const submissionurl = document.getElementById('submissionurl').value;
    const catagory = document.getElementById('catagory').value;
    const time = document.getElementById('time').value;

    if (!username || !email || !catagory) {
        alert("You need a name, email, video or url of your submission, and speedrun catagory.");
        return;
    }

    const formData = {
        name: username,
        email: email,
        submissionurl: submissionurl,
        submission: submission,
        catagory: catagory,
        time: time
    };

    console.log(formData);
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "submit.json", true);
    xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
    xhr.onreadystatechange = function () {
        if (xhr.readyState === 4 && xhr.status === 200) {
            const message = document.getElementById('message');
            const response = JSON.parse(xhr.responseText);
            message.textContent = response.message;
            const form = document.getElementById('speedrunForm');
            form.textContent = '';
        } else if (xhr.readyState === 4) {
            alert('Error submitting form.');
        }
    };
    xhr.send(JSON.stringify(formData));
    alert(`Success: ${username}`)
});