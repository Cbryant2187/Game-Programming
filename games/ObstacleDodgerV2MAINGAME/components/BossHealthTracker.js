class BossHealthTracker extends Component{
    text = "-"
    update() {
        this.gameObject.getComponent(TextLabel).text = this.text.repeat(Globals.bossHealth)
    }
}
