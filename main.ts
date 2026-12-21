// AZUMANGA DONJARA DAIOH DX (Japanese Voice Lines + Difficulty Curve | V1 + V2 Safe)
let state = "MODE_SELECT" // "MODE_SELECT", "PICK_MAIN", "PICK_COMP", "PLAY"
let menuChoice = 1 // 1 = 1P Story, 2 = 2P Radio VS
let isStory = false
let stage = 1
let cpuTimer = 0
let cpuSpeed = 32

let mainChar = 1 // 1=Chiyo, 2=Osaka, 3=Sakaki, 4=Tomo
let compChar = 8 // 1-11 (Starts with Chiyo-chichi in Story Mode)
let activeChar = 1
let selectCursor = 1

let points = 300
let slyActive = false
let shieldActive = false
let hand: number[] = []
let cursor = 0
let incomingTile = 0
let canSteal = false

radio.setGroup(42)

function sfxBeep(freq: number, ms: number) {
    music.playTone(freq, ms)
}

function sfxFanfare() {
    music.playTone(523, 90)
    music.playTone(659, 90)
    music.playTone(784, 90)
    music.playTone(1046, 200)
}

function sfxAlert() {
    music.playTone(880, 70)
    music.playTone(1175, 110)
}

function playVoice(id: number) {
    if (id == 1) {
        music.playTone(1046, 50)
        music.playTone(1319, 70)
        basic.showString("HAI!")
    } else if (id == 2) {
        music.playTone(392, 140)
        music.playTone(330, 180)
        basic.showString("NANDAYANEN")
    } else if (id == 3) {
        music.playTone(440, 120)
        basic.showString("KAWAII..")
    } else if (id == 4) {
        music.playTone(659, 45)
        music.playTone(880, 45)
        music.playTone(1046, 80)
        basic.showString("YOSHI!")
    } else if (id == 5) {
        music.playTone(587, 60)
        basic.pause(30)
        music.playTone(587, 80)
        basic.showString("YAMENASAI!")
    } else if (id == 6) {
        music.playTone(784, 60)
        music.playTone(1046, 90)
        basic.showString("IKUZO!")
    } else if (id == 7) {
        music.playTone(1046, 50)
        music.playTone(698, 50)
        music.playTone(1175, 90)
        basic.showString("URUSAI!")
    } else if (id == 8) {
        music.playTone(131, 120)
        music.playTone(196, 150)
        basic.showString("HARO-")
    } else if (id == 9) {
        music.playTone(880, 50)
        music.playTone(988, 70)
        basic.showString("SAKAKI-SAN")
    } else if (id == 10) {
        music.playTone(659, 60)
        music.playTone(784, 60)
        music.playTone(659, 80)
        basic.showString("YOKU DEKITA")
    } else {
        music.playTone(349, 70)
        music.playTone(370, 70)
        music.playTone(349, 90)
        basic.showString("MAI WAIFU!")
    }
}

function showMainMenu() {
    basic.clearScreen()
    if (menuChoice == 1) {
        basic.showLeds(`
            . . # . .
            . # # # .
            . . # . .
            . # . # .
            . . . . .
            `)
    } else {
        basic.showLeds(`
            . # . # .
            # # # # #
            . # . # .
            # . # . #
            . . . . .
            `)
    }
}

function showTile(id: number) {
    basic.clearScreen()
    if (id == 1) {
        basic.showLeds(`
            # . . . #
            # # . # #
            . # # # .
            . # # # .
            . . . . .
            `)
    } else if (id == 2) {
        basic.showLeds(`
            . # # # .
            # . . . #
            # # . # #
            # . . . #
            . # # # .
            `)
    } else if (id == 3) {
        basic.showLeds(`
            # . . . #
            # # # # #
            # . # . #
            # # # # #
            . # # # .
            `)
    } else if (id == 4) {
        basic.showLeds(`
            . # # # .
            # # # # #
            # . # . #
            # . . . #
            . . . . .
            `)
    } else if (id == 5) {
        if (state == "PICK_COMP") {
            basic.showLeds(`
                . # # # .
                # # . # #
                # # # # #
                # . . . #
                . # # # .
                `)
        } else {
            basic.showLeds(`
                # . . . #
                # # # # #
                # # . # #
                # # # # #
                . . . . .
                `)
        }
    } else if (id == 6) {
        basic.showLeds(`
            . # # # .
            # # # # #
            . # . # .
            . # # # .
            . . . . .
            `)
    } else if (id == 7) {
        basic.showLeds(`
            # # # # #
            # . # . #
            # . . . #
            # # # # #
            # . . . #
            `)
    } else if (id == 8) {
        basic.showLeds(`
            # . . . #
            # # # # #
            # # . # #
            # # # # #
            . . . . .
            `)
    } else if (id == 9) {
        basic.showLeds(`
            . # # # #
            # . . . #
            # # . # #
            . # # # .
            . . . . .
            `)
    } else if (id == 10) {
        basic.showLeds(`
            . # # # .
            # # # # #
            # . # . #
            # # # # #
            . . . . .
            `)
    } else if (id == 11) {
        basic.showLeds(`
            # # . # #
            # # . # #
            . . . . .
            # # # # #
            # . # . #
            `)
    }
}

function getCharName(id: number): string {
    if (id == 1) return "CHIYO"
    if (id == 2) return "OSAKA"
    if (id == 3) return "SAKAKI"
    if (id == 4) return "TOMO"
    if (id == 5) return "YOMI"
    if (id == 6) return "KAGURA"
    if (id == 7) return "YUKARI"
    if (id == 8) return "CHICHI"
    if (id == 9) return "KAORIN"
    if (id == 10) return "NYAMO"
    return "KIMURA"
}

function getStageRival(stg: number): number {
    if (stg == 1) return 4
    if (stg == 2) return 5
    if (stg == 3) return 6
    if (stg == 4) return 10
    return 7
}

function chibiBounce() {
    basic.clearScreen()
    led.plot(1, 3)
    led.plot(3, 3)
    basic.pause(70)
    led.plot(2, 1)
    basic.pause(70)
}

function dealHand() {
    hand = []
    cursor = 0
    canSteal = false
    cpuTimer = 0
    for (let i = 0; i < 6; i++) {
        hand.push(randint(1, 5))
    }
    chibiBounce()
    showTile(hand[cursor])
}

function startStoryStage(stg: number) {
    stage = stg
    points = 300
    slyActive = false
    shieldActive = false
    cpuSpeed = 37 - (stage * 5)
    let rival = getStageRival(stage)
    if (stage == 5) basic.showString("BOSS")
    else basic.showString("STG" + stage)
    basic.showString("VS " + getCharName(rival))
    playVoice(rival)
    state = "PLAY"
    dealHand()
}
// DX Boot Logo & Visual Main Menu
sfxFanfare()
basic.showLeds(`
    # # . # #
    # . # . #
    # . # # #
    # . # . #
    # # . # #
    `)
basic.pause(700)
showMainMenu()

input.onButtonPressed(Button.A, function () {
    if (state == "MODE_SELECT") {
        sfxBeep(523, 50)
        menuChoice = (menuChoice == 1) ? 2 : 1
        showMainMenu()
    } else if (state == "PICK_MAIN") {
        sfxBeep(523, 50)
        selectCursor = (selectCursor % 4) + 1
        showTile(selectCursor)
    } else if (state == "PICK_COMP") {
        sfxBeep(523, 50)
        selectCursor = (selectCursor % 11) + 1
        showTile(selectCursor)
    } else if (state == "PLAY") {
        canSteal = false
        sfxBeep(587, 40)
        cursor = (cursor + 1) % 6
        basic.showNumber(cursor + 1)
        basic.pause(100)
        showTile(hand[cursor])
    }
})

input.onButtonPressed(Button.B, function () {
    if (state == "MODE_SELECT") {
        sfxBeep(784, 90)
        if (menuChoice == 1) {
            isStory = true
            stage = 1
            compChar = 8
            state = "PICK_MAIN"
            selectCursor = 1
            basic.showString("1P")
            showTile(selectCursor)
        } else {
            isStory = false
            state = "PICK_MAIN"
            selectCursor = 1
            basic.showString("2P")
            showTile(selectCursor)
        }
    } else if (state == "PICK_MAIN") {
        mainChar = selectCursor
        activeChar = mainChar
        basic.showString(getCharName(mainChar))
        playVoice(mainChar)
        if (isStory) {
            startStoryStage(1)
        } else {
            state = "PICK_COMP"
            basic.showString("P2")
            selectCursor = 5
            showTile(selectCursor)
        }
    } else if (state == "PICK_COMP") {
        compChar = selectCursor
        basic.showString(getCharName(compChar))
        playVoice(compChar)
        state = "PLAY"
        basic.showString("300")
        dealHand()
    } else if (state == "PLAY") {
        canSteal = false
        sfxBeep(330, 60)
        let discarded = hand[cursor]
        if (!isStory) radio.sendNumber(discarded)
        hand[cursor] = randint(1, 5)
        chibiBounce()
        showTile(hand[cursor])
    }
})

input.onGesture(Gesture.Shake, function () {
    if (state == "PLAY") {
        activeChar = (activeChar == mainChar) ? compChar : mainChar
        chibiBounce()
        playVoice(activeChar)
        if (points >= 30) {
            if ((activeChar == 4 || activeChar == 7) && !slyActive) {
                points -= 30
                sfxAlert()
                basic.showString("REROLL!")
                dealHand()
                return
            } else if ((activeChar == 3 || activeChar == 8) && hand[cursor] != 5) {
                points -= 30
                hand[cursor] = 5
                sfxAlert()
                basic.showString("CAT!")
            } else if (activeChar == 5 && !shieldActive) {
                points -= 30
                shieldActive = true
                sfxAlert()
                basic.showString("GUARD!")
            } else if (activeChar == 9 && hand[cursor] != 3) {
                points -= 30
                hand[cursor] = 3
                sfxAlert()
                basic.showString("SAKAKI!")
            } else if (activeChar == 10 && points < 300) {
                points += 20
                sfxFanfare()
                basic.showString("HEAL!")
            } else if (activeChar == 11) {
                points -= 30
                hand[cursor] = randint(1, 4)
                basic.showString("WAIFU!")
            } else if (!slyActive) {
                points -= 30
                slyActive = true
                sfxAlert()
                basic.showString("SLY!")
            }
        }
        showTile(hand[cursor])
    }
})

function takeDamage(dmg: number) {
    if (shieldActive) {
        dmg = Math.idiv(dmg, 2)
        shieldActive = false
        basic.showString("GUARD!")
    }
    points -= dmg
    sfxBeep(220, 200)
    basic.showString("-" + dmg)
    if (points <= 0) {
        basic.showString("LOSE")
        points = 300
        state = "MODE_SELECT"
        showMainMenu()
    } else {
        basic.showNumber(points)
        dealHand()
    }
}

radio.onReceivedNumber(function (receivedNumber) {
    if (state == "PLAY" && !isStory) {
        if (receivedNumber >= 100) {
            takeDamage(receivedNumber - 100)
        } else {
            incomingTile = receivedNumber
            canSteal = true
            sfxAlert()
            basic.showString("!")
            showTile(incomingTile)
        }
    }
})

basic.forever(function () {
    if (state == "PLAY" && isStory) {
        basic.pause(1000)
        cpuTimer++
        if (cpuTimer == Math.idiv(cpuSpeed, 2)) {
            incomingTile = randint(1, 5)
            canSteal = true
            sfxAlert()
            basic.showString("!")
            showTile(incomingTile)
        } else if (cpuTimer >= cpuSpeed) {
            let cpuDmg = 15 + (stage * 10)
            takeDamage(cpuDmg)
        }
    }
})

function getYakuScore(set1: number, set2: number): number {
    if (set1 == set2) {
        basic.showString("DAIOH!")
        return 300
    }
    if ((set1 == 2 && set2 == 4) || (set1 == 4 && set2 == 2)) {
        basic.showString("BONEHEADS!")
        return 103
    }
    if ((set1 == 2 && set2 == 3) || (set1 == 3 && set2 == 2)) {
        basic.showString("NAMAKO!")
        return 40
    }
    if ((set1 == 1 && set2 == 4) || (set1 == 4 && set2 == 1)) {
        basic.showString("FRIENDS!")
        return 40
    }
    return 15
}

input.onButtonPressed(Button.AB, function () {
    if (state != "PLAY") return
    if (canSteal) {
        sfxAlert()
        hand[cursor] = incomingTile
        canSteal = false
        basic.showString("PON!")
        showTile(hand[cursor])
        return
    }
    let s = hand.slice(0)
    s.sort((a, b) => a - b)
    let a = s.shift(), b = s.shift(), c = s.shift()
    let d = s.shift(), e = s.shift(), f = s.shift()
    if (a == b && b == c && d == e && e == f) {
        music.playTone(523, 70)
        music.playTone(659, 70)
        music.playTone(784, 70)
        music.playTone(1046, 140)
        basic.showString("DONJARA!")
        playVoice(activeChar)
        let win = getYakuScore(a, d) + (slyActive ? 100 : 0)
        slyActive = false
        for (let t of hand) {
            if (t == 5) win += 10
            if (t == activeChar) win += 15
        }
        points += win
        basic.showString("+" + win)
        if (isStory) {
            let defeated = getStageRival(stage)
            compChar = defeated
            activeChar = compChar
            basic.showString("GOT " + getCharName(defeated) + "!")
            playVoice(defeated)
            if (stage < 5) {
                startStoryStage(stage + 1)
            } else {
                sfxFanfare()
                basic.showString("DX CHAMPION!")
                state = "MODE_SELECT"
                showMainMenu()
            }
        } else {
            radio.sendNumber(100 + win)
            dealHand()
        }
    } else {
        sfxBeep(196, 180)
        basic.showIcon(IconNames.No)
        basic.pause(250)
        showTile(hand[cursor])
    }
})
