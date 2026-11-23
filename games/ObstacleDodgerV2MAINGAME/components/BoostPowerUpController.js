class BoostPowerUpController extends Component{
    start(){
        
    }
    update(){
        const players = GameObject.findGameObjectsWithTag("Player")

        for(const player of players){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, player)){

                instantiate(new BoostedPlayerObject(), player.transform.position.clone())
                player.destroy()
                this.gameObject.destroy()

            }
        }
    }
}
