const Keyboard = {
    elements: {
        main: null,
        keysContainer: null,
        keys: []
    },

    eventHandlers:{
        oninput: null,
        onclose: null,
    },

    properties: {
        value: "",
        capsLock: false
    },

    init(){
        //main elements
        this.elements.main = document.createElement("div");
        this.elements.keysContainer = document.createElement("div");

        //set up elements
        this.elements.main.classList.add("keyboard", "1keyboard-hidden");
        this.elements.keysContainer.classList.add("keyboard", "keyboard-keys");

        //Add to DOM
        this.elements.main.appendChild(this.elements.keysContainer);
        document.body.appendChild(this.elements.main);
    },

    _createkeys(){
        const fragment = document.createDocumentFragment();
        const keyLayout = [
            "1", "2", "3", "4","5", "6", "7", "8", "9", "0", "backspace", 
            "q","w","e", "r", "t", "y", "u", "i", "o", "p",
            "cap", "a","s", "d", "f","g", "h", "j","k","l", "enter",
            "done", "z", "x", "c", "v", "b", "n", "m", ",", ".", "?",
            "space"
        ];

        //create html for icon
        const createIconHTML = (icon_name) => {
            return `<i class="">${icon_name}`
        };

        keyLayout.forEach(key =>{
            const keyElement = document.createElement("button");
            const insertLineBreak = ["backspace", "p", "enter", "?"].indexOf(key) !== -1;

            //add classes
            keyElement.setAttribute("type", "button");
            keyElement.classList.add("keyboard-key");

            switch (key){
                case "backspace":
                    keyElement.classList.add("key-wide");
                    keyElement.innerHTML = createIconHTML("backspace");
                    keyElement.addEventListener("click", () => {
                        this.properties.value = this.properties.value.substring(0, this.properties.value.length - 1);
                        this._triggerEvents(oninput);
                    });
                    break;

                    case "caps":
                    keyElement.classList.add("key-wide", "key-activatable");
                    keyElement.innerHTML = createIconHTML("keyboard_capslock");
                    keyElement.addEventListener("click", () => {
                        this._toggleCapsLock();
                        keyElement.classList.toggle("key-activate", this.properties.capsLock);
                    });
                    break;

                    case "enter":
                    keyElement.classList.add("key-wide");
                    keyElement.innerHTML = createIconHTML("keyboard_return");
                    keyElement.addEventListener("click", () =>{
                        this.properties.value += "\n";
                        this._triggerEvents("oninput");
                    });
                    case "spacebar":
                        keyElement.classList.add("key-extra_wide");
                    keyElement.innerHTML = createIconHTML("spacebar");
                    keyElement.addEventListener("click", () =>{
                        this.properties.value += "\n";
                        this._triggerEvents("oninput");
                    });
                        

                    break;

            }


        });
    },

    _triggerEvents(handlerName){
        console.log("Event Triggered: Event Name:" + handlerName);
    },

    _toggleCapsLock(){
        console.log("Caps Lock Toggled");
    },

    _open(initalValue, oninput, onclose){},

    _close(){},
};

window.addEventListener("DOMContentLoaded", function() {
    Keyboard.init();
})