class WinScene extends Scene{
    constructor(){
        super("lightblue")
        this.instantiate(new SquareGameObject(), new Vector2(0,0), 0)
        this.instantiate(new TryAgainGameObject(), new Vector2(100, 100))
        this.instantiate(new MainMenuButton(), new Vector2(-100, 100))
        
        const gameOverText = new RectGameObject("WrappedText", [], "UI")
        const tryAgain = new RectGameObject("WrappedText", [], "UI")
        const menuText = new RectGameObject("WrappedText", [], "UI")

        gameOverText.addComponent(new TextLabel(), {fillStyle:"Black", text:"Win :)",
            textAlign: "center", 
            textBaseline: "middle",
            font:"200px Times"})

        gameOverText.transform.anchorMin = new Vector2(.52, .2)
        gameOverText.transform.anchorMax = new Vector2(.52, .2)
        gameOverText.transform.offsetLowerRight = new Vector2(1, 1)
        gameOverText.transform.useLetterBoxing = true

        tryAgain.addComponent(new TextLabel(), {fillStyle:"Black", text:"Main Menu",
            textAlign: "center", 
            textBaseline: "middle",
            font:"50px Times"})
        
        tryAgain.transform.anchorMin = new Vector2(.41, .75)
        tryAgain.transform.anchorMax = new Vector2(.41, .75)
        tryAgain.transform.offsetLowerRight = new Vector2(1, 1)
        tryAgain.transform.useLetterBoxing = true

        menuText.addComponent(new TextLabel(), {fillStyle:"Black", text:"Try Again..?",
            textAlign: "center", 
            textBaseline: "middle",
            font:"50px Times"})

        menuText.transform.anchorMin = new Vector2(.6, .75)
        menuText.transform.anchorMax = new Vector2(.6, .75)
        menuText.transform.offsetLowerRight = new Vector2(1, 1)
        menuText.transform.useLetterBoxing = true

        this.instantiate(gameOverText, new Vector2(480, 200))
        this.instantiate(tryAgain, new Vector2(675, 375))
        this.instantiate(menuText, new Vector2(475, 375))
    }
}