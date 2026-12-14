class MenuScene extends Scene{
    constructor(){
        super("white")
        this.instantiate(new SquareGameObject(), new Vector2(0,0), 0)
        this.instantiate(new TryAgainGameObject(), new Vector2(0, 180))
        this.instantiate(new DifficultyOneButton(), new Vector2(300, 0))
        this.instantiate(new DifficultyTwoButton(), new Vector2(300, 50))
        this.instantiate(new DifficultyThreeButton(), new Vector2(300, 100))

        const menuText = new RectGameObject("WrappedText", [], "UI")
        const playText = new RectGameObject("WrappedText", [], "UI")

        const difficulty1Text = new RectGameObject("WrappedText", [], "UI")
        const difficulty2Text = new RectGameObject("WrappedText", [], "UI")
        const difficulty3Text = new RectGameObject("WrappedText", [], "UI")

        const verText = new RectGameObject("text", [], "UI")

        verText.addComponent(new TextLabel(), {fillstyle:"Black", text:"Version 1.03   *if the game seems sluggish (clearly not at 60fps), check to make sure you're computer isn't in any battery saving mode.",
            textAlign: "left", 
            textBaseline: "middle",
            font:"25px times"})
        
        verText.transform.anchorMin = new Vector2(.05, .95)
        verText.transform.anchorMax = new Vector2(.05, .95)
        verText.transform.offsetLowerRight = new Vector2(1, 1)
        verText.transform.useLetterBoxing = true

        menuText.addComponent(new TextLabel(), {fillStyle:"Black", text:"Obstacle Dodger",
            textAlign: "center", 
            textBaseline: "middle",
            font:"200px Times"})

        menuText.transform.anchorMin = new Vector2(.5, .2)
        menuText.transform.anchorMax = new Vector2(.5, .2)
        menuText.transform.offsetLowerRight = new Vector2(1, 1)
        menuText.transform.useLetterBoxing = true
        
        playText.addComponent(new TextLabel(), {fillStyle:"Black", text:"PLAY",
            textAlign: "center", 
            textBaseline: "middle",
            font:"70px Times"})

        playText.transform.anchorMin = new Vector2(.5, .75)
        playText.transform.anchorMax = new Vector2(.5, .75)
        playText.transform.offsetLowerRight = new Vector2(1, 1)
        playText.transform.useLetterBoxing = true

        difficulty1Text.addComponent(new TextLabel(), {fillStyle:"Black", text:"Difficulty I", font:"60px Times"})
        difficulty2Text.addComponent(new TextLabel(), {fillStyle:"Black", text:"Difficulty II", font:"60px Times"})
        difficulty3Text.addComponent(new TextLabel(), {fillStyle:"Black", text:"Difficulty III", font:"60px Times"})
        
        difficulty1Text.transform.anchorMin = new Vector2(.8, .515)
        difficulty1Text.transform.anchorMax = new Vector2(.8, .515)
        difficulty1Text.transform.offsetLowerRight = new Vector2(1, 1)
        difficulty1Text.transform.useLetterBoxing = true

        difficulty2Text.transform.anchorMin = new Vector2(.8, .60)
        difficulty2Text.transform.anchorMax = new Vector2(.8, .60)
        difficulty2Text.transform.offsetLowerRight = new Vector2(1, 1)
        difficulty2Text.transform.useLetterBoxing = true

        difficulty3Text.transform.anchorMin = new Vector2(.8, .68)
        difficulty3Text.transform.anchorMax = new Vector2(.8, .68)
        difficulty3Text.transform.offsetLowerRight = new Vector2(1, 1)
        difficulty3Text.transform.useLetterBoxing = true

        this.instantiate(menuText)
        this.instantiate(playText)
        this.instantiate(difficulty1Text, new Vector2(960, 310))
        this.instantiate(difficulty2Text, new Vector2(960, 360))
        this.instantiate(difficulty3Text, new Vector2(960, 410))
        this.instantiate(verText, new Vector2(0, 0))
    }
}
