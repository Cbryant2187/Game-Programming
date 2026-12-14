class EnemyLaserController extends Component {
    update() {
        this.transform.position.y += Time.deltaTime * 200

        if (this.transform.position.y < 50) {
            this.gameObject.destroy()
        }

        //Collision Check

    }
}