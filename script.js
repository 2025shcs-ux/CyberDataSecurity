document.getElementById("childForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        parent_email: document.getElementById("email").value,
        sensitive_info: document.getElementById("sensitive").value,
        parent_consent: document.getElementById("consent").checked
    };

    if (!data.parent_consent) {
        alert("❌ Parent consent is required!");
        return;
    }

    fetch("/submit", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(res => {
        document.getElementById("result").innerText = res.message;
        document.getElementById("childForm").reset();
    });
});