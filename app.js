import { auth, createUserWithEmailAndPassword } from "./firebaseConfig.js";

let emailInput = document.querySelector("#email-inp");
let passInput = document.querySelector("#password-inp");
let registerForm = document.querySelector("#register-form");
let messageBox = document.querySelector("#message-box");

const msg = {
    show(message, type = "error") {
        if (!messageBox) return;
        messageBox.textContent = message;
        const variant = type === "success"
            ? "border border-green-200 bg-green-50 text-green-700"
            : "border border-red-200 bg-red-50 text-red-700";
        messageBox.className = `mt-4 rounded-xl px-4 py-3 text-sm ${variant}`;
    },
    clear() {
        if (!messageBox) return;
        messageBox.textContent = "";
        messageBox.className = "mt-4 min-h-[2.25rem] text-sm";
    }
};

let validateForm = () => {
    if (emailInput.value.length < 1 || passInput.value.length < 1) {
        msg.show("Please fill in all fields.");
        return false;
    }
    msg.clear();
    return true;
};

let createUser = async () => {
    try {
        if (!validateForm()) {
            return;
        }

        await createUserWithEmailAndPassword(auth, emailInput.value, passInput.value)
            .then((userCredential) => {
                const user = userCredential.user;
                console.log("success")
                console.log("userCredential =>", user);
                msg.show("Account created successfully!", "success");
                emailInput.value = "";
                passInput.value = "";
            });

    } catch (error) {
        if (error.code === 'auth/email-already-in-use') {
            msg.show('This email is already registered. Please sign up with a different email.');
        } else if (error.code === 'auth/invalid-email') {
            msg.show('The email address is not valid.');
        } else if (error.code === 'auth/weak-password') {
            msg.show('The password must be at least 6 characters long.');
        } else {
            msg.show('Something went wrong: ' + error.message);
        }
        console.error(error)
    }
}

registerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    createUser();
});