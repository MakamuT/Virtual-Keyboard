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
        this.elements.main.classList.add("keyboard", "keyboard-hidden");
        this.elements.keysContainer.classList.add(".keyboard-keys");
        this.elements.keysContainer.appendChild(this._createkeys());

        this.elements.keys = this.elements.keysContainer.querySelectorAll(".key");

        //Add to DOM
        this.elements.main.appendChild(this.elements.keysContainer);
        document.body.appendChild(this.elements.main);

        //Use keyboard
        document.querySelectorAll(".use-keyboard-input").forEach(element => {
            element.addEventListener("focus", () =>{
                this.open(element.value, currentValue => {
                    element.value = currentValue;
                });
            });
        })
    },

    _createkeys(){
        const fragment = document.createDocumentFragment();
        const keyLayout = [
            "1", "2", "3", "4","5", "6", "7", "8", "9", "0", "backspace", 
            "q","w","e", "r", "t", "y", "u", "i", "o", "p",
            "caps", "a","s", "d", "f","g", "h", "j","k","l", "enter",
            "done", "z", "x", "c", "v", "b", "n", "m", ",", ".", "?",
            "space"
        ];

        //create html for icon
        const createIconHTML = (icon_name) => {
            return `<i class="material-icons">${icon_name}</i>`;
        };

        keyLayout.forEach(key =>{
            const keyElement = document.createElement("button");
            const insertLineBreak = ["backspace", "p", "enter", "?"].indexOf(key) !== -1;

            //add classes
            keyElement.setAttribute("type", "button");
            keyElement.classList.add("key");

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
                    break;

                    case "spacebar":
                        keyElement.classList.add("key-extra_wide");
                    keyElement.innerHTML = createIconHTML("space_bar");
                    keyElement.addEventListener("click", () =>{
                        this.properties.value += " ";
                        this._triggerEvents("oninput");
                    });
                    break;

                    case "done":
                    keyElement.classList.add("key-wide", "key-dark");
                    keyElement.innerHTML = createIconHTML("check_circle");
                    keyElement.addEventListener("click", () =>{
                        this.close();
                        this._triggerEvents("onclose");
                    });

                    break;
                    default:
                        keyElement.textContent = key.toLowerCase();
                        keyElement.addEventListener("click", () =>{
                            this.properties.value += this.properties.capsLock ? key.toUpperCase() : key.toLowerCase();
                            this._triggerEvents("oninput");
                        });
                        break;                  
            }
            fragment.appendChild(keyElement);
            if(insertLineBreak){
                fragment.appendChild(document.createElement("br"));
            }
        });
        return fragment;
    },

    _triggerEvents(handlerName){
        if (typeof this.eventHandlers[handlerName] == "function"){
            this.eventHandlers[handlerName](this.properties.value); 
        }
        console.log("Event Triggered: Event Name:" + handlerName);
    },

    _toggleCapsLock(){
        this.properties.capsLock = !this.properties.capsLock;

        for(const key of this.elements.keys){
            if(key.childElementCount === 0){
                key.textContent = this.properties.capsLock ? key.textContent.toUpperCase() : key.textContent.toLowerCase();
            }
        }
        console.log("Caps Lock Toggled");
    },

    open(initalValue, oninput, onclose){
        this.properties.value = initalValue || "";
        this.eventHandlers.oninput = oninput;
        this.eventHandlers.onclose = onclose;
        this.elements.main.classList.remove("keyboard-hidden");
    },

    close(){
        this.properties.value = " ";
        this.eventHandlers.oninput = oninput;
        this.eventHandlers.onclose = onclose;
        this.elements.main.classList.add("keyboard-hidden");
    },
};

window.addEventListener("DOMContentLoaded", function() {
    Keyboard.init();
    Keyboard.open("dcode", function(currentValue){
        console.log(currentValue);
    },
    function(currentValue){
        console.log("keyboard closed! Finishing value: " + currentValue);
    }
)
})