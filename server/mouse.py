import pyautogui
import sys

pyautogui.PAUSE = 0
pyautogui.FAILSAFE = False

command = sys.argv[1]

# Helper for combos
def press_combo(combo):
    for k in combo:
        pyautogui.keyDown(k)
    for k in reversed(combo):
        pyautogui.keyUp(k)

if command == "move":
    dx = int(sys.argv[2])
    dy = int(sys.argv[3])
    pyautogui.moveRel(dx, dy, duration=0)

elif command == "center":
    w, h = pyautogui.size()
    pyautogui.moveTo(w // 2, h // 2, duration=0)

elif command == "left_click":
    pyautogui.click()

elif command == "right_click":
    pyautogui.click(button="right")

elif command == "key":
    key = sys.argv[2]
    pyautogui.press(key)

elif command == "combo":
    keys = sys.argv[2].split(",")
    press_combo(keys)

# Alt-Held mode (proper Alt+Tab navigation)
elif command == "alt_tab_down":
    pyautogui.keyDown("alt")

elif command == "tab_press":
    pyautogui.press("tab")

elif command == "alt_up":
    pyautogui.keyUp("alt")
