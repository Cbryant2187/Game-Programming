class RLMegaObstacleObject extends GameObject{
    constructor(){
        super("Obstacle", ["Obstacle", "Mega"], "default")
        this.addComponent(new Polygon(), {fillStyle: 'darkblue', points: Assets.diamond})
        this.addComponent(new Collider())
        this.addComponent(new RLHorizontalObstacleComponent)
        this.transform.scale = new Vector2(100, 130)
    }
}