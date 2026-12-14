class SuperPowerUpController extends Component{
    powerUpTime = 0
    acceptedTime = 0
    nextPowerUp = Math.random()

    start(){
    }

    update(){
        this.powerUpTime++
        this.acceptedTime = Math.random()

        if(this.powerUpTime > 135 - (Globals.difficulty * 5)){
            if (this.acceptedTime <= 0.1){
                let newX = Math.floor(Math.random() * (-500 - 500 + 1)) + 500;
                let newY = Math.floor(Math.random() * (-200 - 175 + 1)) + 175;

                if (this.nextPowerUp <= 1){
                    //instantiate(new ClearBoardPowerUp(), new Vector2(newX, newY))
                    instantiate(new BoostPowerUp(), new Vector2(newX, newY))
                }
                // } else if (this.nextPowerUp <= 0.66) {
                //     //instantiate(new BoostPowerUp(), new Vector2(newX, newY))
                //     instantiate(new ShieldPowerUpObject(), new Vector2(newX, newY))
                // } else if (this.nextPowerUp <= 1) {
                //     instantiate(new ShieldPowerUpObject(), new Vector2(newX, newY))
                // }

                this.powerUpTime = 0
                this.nextPowerUp = Math.random()
            }
        }
    }
}
