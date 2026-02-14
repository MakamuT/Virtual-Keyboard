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
        this.elements.main.classList.add("keyboard", "keyboard-keys");
    },

    _createkeys(){},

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