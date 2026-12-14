class TriangleGameObject extends GameObject{
    constructor(){
        super("TriangleGameObject", [], "default")
        this.addComponent(new Polygon(), {fillStyle: 'orange', points: Assets.triangle})
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
        this.addComponent(new TriangleController())
        this.transform.scale = new Vector2(11,11)
    }
}