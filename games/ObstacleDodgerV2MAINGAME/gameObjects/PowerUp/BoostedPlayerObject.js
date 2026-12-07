class BoostedPlayerObject extends GameObject{
  constructor(){
    super("Player", ["BoostedPlayer"], "default")
    this.addComponent(new Polygon(), {fillStyle: "orange", points: Assets.diamond})
    this.addComponent(new BoostedPlayerController())
    this.transform.scale = new Vector2(15, 15)
    this.addComponent(new Collider())
    }
}
