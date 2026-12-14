class PlayerShieldPowerUpController extends Component{
    shield1
    shield2
    shield3

    start(){
    
    }

    update(){
        if(Globals.shield == 0){
            this.gameObject.destroy()

        } else if (Globals.shield == 1 && !this.shield1){
            this.shield1 = this.gameObject.addComponent(new Polygon(), {fillStyle:"Cyan", points:Assets.diamond})

        } else if (Globals.shield == 2 && !this.shield2){
            this.shield2 = this.gameObject.addComponent(new Polygon(), {fillStyle:"Blue", points:Assets.diamond})
            
            if(this.shield3){
                this.shield3.destroy()
            }

        } else if (Globals.shield == 3 && !this.shield3)
            this.shield3 = this.gameObject.addComponent(new Polygon(), {fillStyle:"DarkBlue", points:Assets.diamond})

        const players = GameObject.findGameObjectsWithTag("Player")
        for(const player of players){
            
            this.transform.position = player.transform.position.clone()
            
        }   
    }
}
