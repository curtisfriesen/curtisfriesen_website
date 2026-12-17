const config = {
    apiKey: "AIzaSyBH4p6y1Fd04XCeFnCFKOm2TXQFrCzoZQ8",
    authDomain: "curtisfriesenwebsite.firebaseapp.com",
    databaseURL: "https://curtisfriesenwebsite.firebaseio.com/",
    projectId: "curtisfriesenwebsite"
};

firebase.initializeApp(config);

const database = firebase.database();

const secretKeys = {
    key1: "password",
    key2: "10/09/1996",
    key3: "S3XY"
};

const getElement = id => document.getElementById(id);
const getValue = id => getElement(id).value;

async function writeUserData(name) {
    await database.ref("halloffame").push({ name });
}

async function submitSecretForm(event) {
    event.preventDefault();

    const errorMessage = getElement("error-message");
    const successMessage = getElement("success-message");

    const isValid = Object.entries(secretKeys).every(
        ([key, value]) => getValue(key) === value
    );

    errorMessage.classList.toggle("hide", isValid);
    successMessage.classList.toggle("hide", !isValid);

    if (!isValid) return;

    const name = getValue("name").trim();

    if (!name) return;

    try {
        await writeUserData(name);

        window.location.replace("/secret/halloffame.html");
    } catch (error) {
        console.error("Could not submit name:", error);

        errorMessage.classList.remove("hide");
        successMessage.classList.add("hide");
    }
}

async function loadHallOfFame() {
    const list = getElement("halloffame-list");

    if (!list) return;

    try {
        const snapshot = await database
            .ref("halloffame")
            .orderByKey()
            .once("value");

        const fragment = document.createDocumentFragment();

        snapshot.forEach(child => {
            const heading = document.createElement("h2");

            heading.textContent = child.val().name;

            fragment.append(heading);
        });

        list.replaceChildren(fragment);
    } catch (error) {
        console.error("Could not load Hall of Fame:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    getElement("secret-form")?.addEventListener(
        "submit",
        submitSecretForm
    );

    loadHallOfFame();
});