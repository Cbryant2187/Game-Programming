class ShieldPowerUpObjectController extends Component{

    update(){
        const players = GameObject.findGameObjectsWithTag("Player")

        for(const player of players){
            if(Collisions.isCollisionPolygonPolygon(this.gameObject, player)){

                Globals.death -= 1

                instantiate(new PlayerShieldObject(), player.transform.position.clone())
                this.gameObject.destroy()

            }
        }

        if (Globals.death > -1) {
            this.gameObject.destroy()
        }
    }
}
