class SuperMegaObstacleObject extends GameObject{
    constructor(){
        super("SuperMegaObstacleObject", [], "default")
        this.addComponent(new SuperMegaObstacleController)
    }
}
