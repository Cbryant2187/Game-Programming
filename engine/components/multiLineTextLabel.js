class MultiLineTextLabel extends Component{
    /** @type{string} The fill color of the text */
    fillStyle = "black"

    /** @type{string} The string to display */
    text  = "[BLANK]"

    font = "10px Arial"

    maxWidth = 200

    /**
     * 
     * @param {CanvasRenderingContext2D} ctx The drawing context
     */
    draw(ctx) {
        //Since we have an engine now, the canvas should already be
        //the right size and cleared


        //Signaling to the context that I'm going to draw something
        ctx.save()

        //Set center of our object
        // ctx.translate(this.transform.position.x, this.transform.position.y)
        // ctx.scale(this.transform.scale.x, this.transform.scale.y)
        // ctx.rotate(this.transform.rotation)

        

        //Set the color of the fill
        ctx.fillStyle = this.fillStyle

        ctx.font = this.font
        //Tell the canvas to draw the object


        // let measurement = ctx.measureText(this.text)
        let fontHeight = ctx.measureText("").fontBoundingBoxAscent + ctx.measureText("").fontBoundingBoxDescent
        let y = 0
        let safeLine = ""
        let possibleLine = ""
        for(let word of this.text.split(" "))
        {
            possibleLine = safeLine +  word + " "
            if(ctx.measureText(possibleLine).width > this.maxWidth){
                ctx.fillText(safeLine, 0, y)
                y += fontHeight
                safeLine = word + " "
            }
            else{
                safeLine = possibleLine
            }
        }
        ctx.fillText(safeLine, 0, y)


        //ctx.fillText(this.text, 0, 0)

        //Signaling that I'm done drawing
        ctx.restore()
    }
}