class ShieldPowerUpObjectController extends Component{
    
    update(){
        const players = GameObject.findGameObjectsWithTag("Player")
        for(const player of players){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, player)){

                if(Globals.shield < 3){
                    Globals.shield++
                }

                instantiate(new PlayerShieldObject(), player.transform.position.clone())
                this.gameObject.destroy()

            }
        }
    }
}
