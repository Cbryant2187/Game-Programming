class PlayerShieldObject extends GameObject{
    constructor(){
        super("GameObject")
        this.addComponent(new Polygon(), {fillStyle: "brightblue", points:Assets.square})
        this.transform.scale = new Vector2(15, 15)
    }
}