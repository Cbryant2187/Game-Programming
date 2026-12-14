class SquareGameObject extends GameObject{
  constructor(){
    super("Player", ["Player"], "midground")
    this.addComponent(new Polygon(), {fillStyle: "black", points: Assets.diamond})
    this.addComponent(new PlayerController())
    this.transform.scale = new Vector2(15, 15)
    this.addComponent(new Collider())
  }
}
