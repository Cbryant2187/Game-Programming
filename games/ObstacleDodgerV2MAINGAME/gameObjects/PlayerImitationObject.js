class PlayerImitationObject extends GameObject{
  constructor(){
    super("Imitation", [], "default")
    this.addComponent(new Polygon(), {fillStyle: "black", points: Assets.diamond})
    this.addComponent(new PlayerImitationController())
    this.transform.scale = new Vector2(15, 15)
  }
}
