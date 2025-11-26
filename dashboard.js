function loadDocs() {
    let query = document.getElementById("search").value.toLowerCase();

    db.collection("documents")
    .orderBy("timestamp", "desc")
    .get()
    .then(snapshot => {
        let html = "";
        snapshot.forEach(doc => {
            let data = doc.data();
            if (data.name.toLowerCase().includes(query)) {
                html += `<div>
                    <b>${data.name}</b><br>
                    Category: ${data.category}<br>
                    <a href="${data.url}" target="_blank">Open</a>
                </div>`;
            }
        });
        document.getElementById("docs").innerHTML = html;
    });
}

auth.onAuthStateChanged(user => {
    if (!user) location = "index.html";
    else loadDocs();
});
