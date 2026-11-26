// tests go here; this will not be compiled when this package is used as an extension.
// Tests run only when this extension is opened as its own project,
// never inside a project that adds the extension.
const picked = characterSelect.pickCharacter([
    img`
        . . 2 2 2 2 . .
        . 2 2 2 2 2 2 .
        2 2 f 2 2 f 2 2
        2 2 2 2 2 2 2 2
        2 2 2 2 2 2 2 2
        . 2 2 2 2 2 2 .
        . 2 . . . . 2 .
        2 . . . . . . 2
    `,
    img`
        . . 7 7 7 7 . .
        . 7 7 7 7 7 7 .
        7 7 f 7 7 f 7 7
        7 7 7 7 7 7 7 7
        7 7 7 7 7 7 7 7
        . 7 7 7 7 7 7 .
        . 7 . . . . 7 .
        7 . . . . . . 7
    `,
    img`
        . . 8 8 8 8 . .
        . 8 8 8 8 8 8 .
        8 8 f 8 8 f 8 8
        8 8 8 8 8 8 8 8
        8 8 8 8 8 8 8 8
        . 8 8 8 8 8 8 .
        . 8 . . . . 8 .
        8 . . . . . . 8
    `
])
const player = sprites.create(picked, SpriteKind.Player)
controller.moveSprite(player)
