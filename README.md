# Flipbook

A cartoony 2D frame-by-frame animation app that runs in the browser.

## Features
- Pen, marker, eraser, fill, shapes, spray, eyedropper
- Move, rotate and resize a drawing
- Add pictures from files (button, drag and drop, paste) or from an image link. Pictures stay editable: with the Edit pictures tool (P) select one to move, resize by a corner, rotate by the top dot, send it behind the drawing, merge it into the drawing or delete it. Add more at any time; they are saved and undoable
- Onion skin, undo and redo
- Sound track: drag clips, set volume, trim the start
- Autosaves in your browser

## Screenshots

![Drawing a bouncing ball with onion skin and the frame strip](screenshots/drawing.png)

Scroll to zoom in on the paper (drawing stays under your cursor), right-drag to move it, left-drag to draw.

![Zoomed in on the ball](screenshots/zoom-in.png)
![Zoomed out and moved with right mouse drag](screenshots/zoom-out-pan.png)

## Run it
Open `index.html`, or run `python3 -m http.server` in this folder.

## Shortcuts
- Space: play or stop
- Left and right arrows: change frame
- Ctrl+Z: undo, Ctrl+Shift+Z: redo
- Mouse wheel: zoom the paper at the cursor
- Right mouse drag: move the paper (left mouse draws)
- 0: reset zoom and position

## Extras
- Click and hover sounds, with a mute button
- Download your animation as MP4 or WebM

## Link
flipbook-draw.netlify.app


MORE UPDATES COMING
