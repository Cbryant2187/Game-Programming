class ShieldPowerUpObject extends GameObject{
    constructor(){
        super("ShieldPowerUpObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'darkblue', points: Assets.square})
        this.addComponent(new Polygon(), {fillStyle: 'lightblue', points: Assets.diamond})
        this.addComponent(new Collider())
        this.addComponent(new ShieldPowerUpObjectController())
        this.transform.scale = new Vector2(12, 12)
    }
}
