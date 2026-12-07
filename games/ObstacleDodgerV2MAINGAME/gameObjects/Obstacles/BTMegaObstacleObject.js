class BTMegaObstacleObject extends GameObject{
    constructor(){
        super("Obstacle", ["Obstacle", "Mega"], "default")
        this.addComponent(new Polygon(), {fillStyle: 'darkred', points: Assets.diamond})
        this.addComponent(new Collider())
        this.addComponent(new BTVerticalObstacleComponent)
        this.transform.scale = new Vector2(130, 100)
    }
}
