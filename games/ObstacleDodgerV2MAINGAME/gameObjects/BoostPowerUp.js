class BoostPowerUp extends GameObject{
    constructor(){
        super("BoostPowerUp", ["PowerUp"], "default")
        this.addComponent(new Polygon(), {fillStyle: 'orange', points: Assets.square})
        this.addComponent(new Polygon(), {fillStyle: 'white', points: Assets.diamond})
        this.addComponent(new Collider())
        this.addComponent(new BoostPowerUpController)
        this.transform.scale = new Vector2(12, 12)
    }
}
