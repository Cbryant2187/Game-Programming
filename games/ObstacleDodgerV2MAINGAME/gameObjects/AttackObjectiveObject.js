class AttackObjectiveObject extends GameObject{
    constructor(){
        super("AttackObjectiveObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'yellow', points: Assets.square})
        this.addComponent(new Collider())
        this.addComponent(new AttackObjectiveController())
        this.transform.scale = new Vector2(8, 15)
    }
}
