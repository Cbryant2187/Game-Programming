class EvilSquareObject extends GameObject{
    constructor(){
        super("EvilSquare", ["EvilSquare", "Obstacle"], "foreground")
        this.addComponent(new Polygon(), {fillStyle: 'red', points: Assets.diamond})
        this.addComponent(new Collider())
        this.addComponent(new EvilSquareController())
        this.transform.scale = new Vector2(30, 30)
    }
}
