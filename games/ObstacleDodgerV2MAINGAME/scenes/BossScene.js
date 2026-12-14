class BossScene extends Scene{
    constructor(){
    super("darkgrey")
    this.instantiate(new SquareGameObject(), new Vector2(0, 0))
    this.instantiate(new ObjectiveGameObject(), new Vector2(100, 100))

    this.instantiate(new EvilSquareObject(), new Vector2(0, -200))
    
    this.instantiate(new LevelControllerObject())
    this.instantiate(new SuperPowerUpObject())

    const BossHealth = new RectGameObject("Health", [], "UI")
    BossHealth.addComponent(new TextLabel(), {fillStyle:"red",
        textAlign: "center", 
        textBaseline: "middle",
        font:"100px times"})

    BossHealth.transform.anchorMin = new Vector2(.5, .1)
    BossHealth.transform.anchorMax = new Vector2(.5, .1)
    BossHealth.transform.offsetLowerRight = new Vector2(3, 5)
    BossHealth.transform.useLetterBoxing = true
    
    BossHealth.addComponent(new BossHealthTracker())
    this.instantiate(BossHealth, new Vector2(0, 50))

    const BossTitle = new RectGameObject("Label", [], "UI")
    BossTitle.addComponent(new TextLabel(), {fillStyle:"red", text:"The Evil Red Fella",
        textAlign: "center", 
        textBaseline: "middle",
        font:"80px times"})

    BossTitle.transform.anchorMin = new Vector2(.5, .05)
    BossTitle.transform.anchorMax = new Vector2(.5, .05)
    BossTitle.transform.offsetLowerRight = new Vector2(2, 1)
    BossTitle.transform.useLetterBoxing = true

    this.instantiate(BossTitle, new Vector2(0, 0))

    }
}
