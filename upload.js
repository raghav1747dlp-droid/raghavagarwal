function uploadDoc() {
    let fileInput = document.getElementById("file");
    let category = document.getElementById("category").value;

    if (!fileInput.files.length) return alert("Choose a file!");

    let file = fileInput.files[0];
    let ref = storage.ref("docs/" + Date.now() + "_" + file.name);

    ref.put(file).then(snapshot => {
        snapshot.ref.getDownloadURL().then(url => {
            db.collection("documents").add({
                name: file.name,
                url: url,
                category: category,
                timestamp: Date.now()
            }).then(() => {
                alert("Uploaded!");
                location = "dashboard.html";
            });
        });
    });
}
