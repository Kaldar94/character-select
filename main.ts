/**
 * Character Select - a ready-made character select screen for MakeCode Arcade.
 */
//% color="#4b7bec" weight=90 icon="" block="Character Select"
namespace characterSelect {
    // How big the highlighted character is drawn (1 = normal size)
    const HIGHLIGHT_SCALE = 2
    // How far the highlighted character pops up, in pixels
    const HIGHLIGHT_LIFT = 10

    // State for the select screen that is currently showing.
    // Kept at namespace level (not inside pickCharacter) so the button
    // handlers only call plain top-level functions.
    let characterList: Image[] = []
    let options: Sprite[] = []
    let index = 0
    let chosen: Image = null

    function highlight() {
        const middleY = screen.height / 2
        for (let i = 0; i < options.length; i++) {
            if (i == index) {
                options[i].scale = HIGHLIGHT_SCALE
                options[i].y = middleY - HIGHLIGHT_LIFT
            } else {
                options[i].scale = 1
                options[i].y = middleY
            }
        }
    }

    function moveRight() {
        index = (index + 1) % options.length
        highlight()
    }

    function moveLeft() {
        index = (index + options.length - 1) % options.length
        highlight()
    }

    function choose() {
        chosen = characterList[index]
    }

    /**
     * Show a character select screen and wait until the player picks one.
     * Press left and right to move, and A to choose.
     * @param characters the images the player can choose from
     * @param title the text shown at the top of the screen
     */
    //% blockId=characterselect_pick
    //% block="pick character from $characters||with title $title"
    //% characters.shadow="lists_create_with"
    //% characters.defl="screen_image_picker"
    //% title.defl="Choose your character!"
    //% expandableArgumentMode="toggle"
    //% weight=100
    export function pickCharacter(characters: Image[], title?: string): Image {
        if (!characters || characters.length == 0) return null
        if (title === undefined) title = "Choose your character!"

        characterList = characters
        options = []
        index = 0
        chosen = null

        // A brand new scene, so the player's own sprites, backgrounds and
        // button events are paused and left untouched while choosing.
        game.pushScene()

        // Black background with the title written across the top
        const background = image.create(screen.width, screen.height)
        background.fill(15)
        if (title) {
            const textX = Math.max(0, Math.floor((screen.width - title.length * 6) / 2))
            background.print(title, textX, 4, 1)
        }
        scene.setBackgroundImage(background)

        // Spread the characters evenly across the screen
        const gap = screen.width / characters.length
        for (let i = 0; i < characters.length; i++) {
            const option = sprites.create(characters[i])
            option.x = Math.floor(gap * i + gap / 2)
            options.push(option)
        }
        highlight()

        controller.right.onEvent(ControllerButtonEvent.Pressed, moveRight)
        controller.left.onEvent(ControllerButtonEvent.Pressed, moveLeft)
        controller.A.onEvent(ControllerButtonEvent.Pressed, choose)

        while (!chosen) {
            pause(20)
        }

        // Throw away the select screen and go back to the player's game
        game.popScene()
        options = []
        return chosen
    }
}
