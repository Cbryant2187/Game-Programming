class Input {
    /**
     * @type{string[]} A list of the keys that are currently pressed
     */
    static keysDown = []

    static keysDownThisFrame = []
    static keysUpThisFrame = []


    static mouseButtonsDown = []
    static mouseButtonsDownThisFrame = []
    static mouseButtonsUpThisFrame = []

    static mousePosition
    static mousePositionLastFrame
    static mouseDelta

    static mousemove(event){
        if(Input.mousePosition){
            Input.mousePositionLastFrame = Input.mousePosition
        }
        Input.mousePosition = new Vector2(event.clientX, event.clientY)
        if(Input.mousePositionLastFrame){
            Input.mouseDelta = Input.mousePosition.minus(Input.mousePositionLastFrame)
        }

    }


    static mousedown(event) {
        if (!Input.mouseButtonsDown.includes(event.button)) {
            Input.mouseButtonsDown.push(event.button)
            Input.mouseButtonsDownThisFrame.push(event.button)
        }
    }

    static mouseup(event) {
        let index = Input.mouseButtonsDown.indexOf(event.button)

        //Remove the key from the array using the split command
        Input.mouseButtonsDown.splice(index, 1)

        Input.mouseButtonsUpThisFrame.push(event.button)
    }


    /**
     * 
     * @param {KeyboardEvent} event Event details for the keydown event
     */
    static keydown(event) {
        //Don't add the key to our list of keys if it is already there
        //Note that we grab event.code
        if (!Input.keysDown.includes(event.code)) {
            Input.keysDown.push(event.code)
            Input.keysDownThisFrame.push(event.code)
        }
    }

    /**
     * 
     * @param {KeyboardEvent} event Event details for the keyup event
     */
    static keyup(event) {
        //Remove a key code from the list of codes
        //In JS, you have to find the index and then remove it from the array

        //Get the index of the key
        let index = Input.keysDown.indexOf(event.code)

        //Remove the key from the array using the split command
        Input.keysDown.splice(index, 1)

        Input.keysUpThisFrame.push(event.code)

    }

    static update() {
        Input.keysDownThisFrame = []
        Input.keysUpThisFrame = []
        Input.mouseButtonsDownThisFrame = []
        Input.mouseButtonsUpThisFrame = []
    }
}