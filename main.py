# Radio Receive

def on_received_number(receivedNumber):
    global damage, points, incomingTile, canSteal
    if receivedNumber >= 100:
        damage = receivedNumber - 100
        points += 0 - damage
        basic.show_string("-" + ("" + str(damage)))
        if points <= 0:
            basic.show_string("LOSE")
            points = 300
        else:
            basic.show_number(points)
            dealHand()
    else:
        incomingTile = receivedNumber
        canSteal = True
        basic.show_string("!")
        showTile(incomingTile)
radio.on_received_number(on_received_number)

def chibiBounce():
    basic.clear_screen()
    if character == "CHIYO":
        led.plot(1, 3)
        led.plot(3, 3)
        basic.pause(80)
        led.plot(2, 2)
        basic.pause(80)
    else:
        led.plot(2, 3)
        basic.pause(80)
        led.plot(2, 1)
        basic.pause(80)
def dealHand():
    global hand, cursor, canSteal
    hand = []
    cursor = 0
    canSteal = False
    for index in range(6):
        hand.append(randint(1, 5))
    chibiBounce()
    showTile(hand[cursor])
def showTile(id2: number):
    basic.clear_screen()
    if id2 == 1:
        basic.show_leds("""
            # . . . #
            # # . # #
            . # # # .
            . # # # .
            . . . . .
            """)
    elif id2 == 2:
        basic.show_leds("""
            . # # # .
            # . . . #
            # # . # #
            # . . . #
            . # # # .
            """)
    elif id2 == 3:
        basic.show_leds("""
            # . . . #
            # # # # #
            # . # . #
            # # # # #
            . # # # .
            """)
    elif id2 == 4:
        basic.show_leds("""
            . # # # .
            # # # # #
            # . # . #
            # . . . #
            . . . . .
            """)
    elif id2 == 5:
        basic.show_leds("""
            # . . . #
            # # # # #
            # # . # #
            # # # # #
            . . . . .
            """)
# Button A: Next tile

def on_button_pressed_a():
    global canSteal, cursor
    canSteal = False
    cursor = (cursor + 1) % 6
    basic.show_number(cursor + 1)
    basic.pause(120)
    showTile(hand[cursor])
input.on_button_pressed(Button.A, on_button_pressed_a)

# A+B: Steal or Call Donjara!

def on_button_pressed_ab():
    global canSteal, winScore, slyActive, points
    if canSteal:
        hand[cursor] = incomingTile
        canSteal = False
        basic.show_icon(IconNames.YES)
        basic.pause(250)
        showTile(hand[cursor])
    else:
        sorted2 = hand.slice(0)
        
        def on_sort(a, b):
            return a - b
        sorted2.sort(on_sort)
        
        if sorted2[0] == sorted2[1] and sorted2[1] == sorted2[2] and sorted2[3] == sorted2[4] and sorted2[4] == sorted2[5]:
            winScore = 50
            if slyActive:
                winScore += 100
                slyActive = False
            for t in hand:
                if t == 5:
                    winScore += 10
            points += winScore
            radio.send_number(100 + winScore)
            basic.show_string("WIN!+" + ("" + str(winScore)))
            dealHand()
        else:
            basic.show_icon(IconNames.NO)
            basic.pause(300)
            showTile(hand[cursor])
input.on_button_pressed(Button.AB, on_button_pressed_ab)

# Button B: Discard & Draw

def on_button_pressed_b():
    global canSteal, discarded
    canSteal = False
    discarded = hand[cursor]
    radio.send_number(discarded)
    hand[cursor] = randint(1, 5)
    chibiBounce()
    showTile(hand[cursor])
input.on_button_pressed(Button.B, on_button_pressed_b)

# Shake (R1): Swap Chiyo/Osaka + Toggle Sly Ability

def on_gesture_shake():
    global character, slyActive, points
    character = "OSAKA" if character == "CHIYO" else "CHIYO"
    chibiBounce()
    basic.show_string(character)
    if not slyActive and points >= 30:
        points += 0 - 30
        slyActive = True
        basic.show_string("SLY!")
    showTile(hand[cursor])
input.on_gesture(Gesture.SHAKE, on_gesture_shake)

discarded = 0
slyActive = False
winScore = 0
cursor = 0
canSteal = False
incomingTile = 0
damage = 0
character = ""
points = 0
# 1=Chiyo, 2=Osaka, 3=Sakaki, 4=Tomo, 5=Chiyo-chichi
hand: List[number] = []
points = 300
character = "CHIYO"
radio.set_group(42)
basic.show_string("300")
dealHand()