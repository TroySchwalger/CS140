
document.getElementById('speedrunForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const submission = document.getElementById('submission').files[0];
    const submissionurl = document.getElementById('submissionurl').value.trim();
    const category = document.getElementById('category').value;
    const time = document.getElementById('time').value.trim();

    // Check required information
    if (!username || !email || !category) {
        alert('Please enter your name, email, and speedrun category.');
        return;
    }

    // Require either a video or a URL
    if (!submission && !submissionurl) {
        alert('Please provide a video file or a submission URL.');
        return;
    }

    // Create the submission data
    const formData = {
        name: username,
        email: email,
        submissionurl: submissionurl,
        category: category,
        time: time
    };

    console.log(formData);

    // Send the submission to the server
    const xhr = new XMLHttpRequest();

    xhr.open('POST', '/submit-speedrun', true);
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            const message = document.getElementById('message');

            if (xhr.status >= 200 && xhr.status < 300) {
                const response = JSON.parse(xhr.responseText);

                message.textContent = response.message;
                document.getElementById('speedrunForm').reset();

            } else {
                message.textContent = 'There was an error submitting your speedrun.';
            }
        }
    };

    xhr.send(JSON.stringify(formData));
});
