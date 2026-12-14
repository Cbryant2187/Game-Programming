class LevelController extends Component{

    start(){
    }

    update(){
        if(Globals.death){
            SceneManager.loadScene(GameOverScene)
            Globals.points = 0
            Globals.levelTracker = 0
            Globals.verticalSwerve = 1
            Globals.bossHealth = 10
        }

        if(Globals.levelTracker == 0){
            if(Globals.points > (Globals.difficulty * 1) + 1){
                SceneManager.loadScene(Scene2)
                Globals.levelTracker++
                Globals.points = 0
                Globals.verticalSwerve = 1
                Globals.horizontalSwerve = 1
            }

        } else if (Globals.levelTracker == 1){
            if(Globals.points > (Globals.difficulty * 1.5) + 1){
                Globals.levelTracker++
                SceneManager.loadScene(Scene3)
                Globals.points = 0
                Globals.verticalSwerve = 1
                Globals.horizontalSwerve = 1
            }
        } else if (Globals.levelTracker == 2){
            if(Globals.points > (Globals.difficulty * 2) + 1){
                Globals.levelTracker++
                SceneManager.loadScene(Scene4)
                Globals.points = 0
                Globals.verticalSwerve = 1
                Globals.horizontalSwerve = 1
            }
        } else if (Globals.levelTracker == 3){
            if(Globals.points > (Globals.difficulty * 2.5) + 1){
                Globals.levelTracker++
                SceneManager.loadScene(BossScene)
                Globals.points = 0
                Globals.verticalSwerve = 1
                Globals.horizontalSwerve = 1
            }
        
        } else if (Globals.levelTracker == 4){
            if(Globals.points >= 50){
                Globals.levelTracker++
                SceneManager.loadScene(WinScene)
                Globals.points = 0
                Globals.verticalSwerve = 1
                Globals.horizontalSwerve = 1
                Globals.bossHealth = 10
        
            }
        }
    }
}
