class PlayerShieldObject extends GameObject{
    constructor(){
        super("GameObject", ["Shield"])
        this.addComponent(new PlayerShieldPowerUpController())
        this.transform.scale = new Vector2(17, 17)
    }
}