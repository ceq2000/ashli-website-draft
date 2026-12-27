# Ashli's website draft

Draft v3 of Ashli Sartorelli's Imago Methods website, built around a weekly photograph and the Look, Feel, Snap, Reflect practice. Plain static HTML: index.html plus photos in img/. teens.html is the QR page printed in the teens book (www.imagomethods.com/teens, mapped in vercel.json). Vercel deploys it with no build step.

The camera at the top of the home page is a 3D render made for this site, not one of Ashli's photographs. `brand/camera/render.py` draws it with Blender (`pip install bpy pillow numpy`), once with the flash off and once lit, and `brand/camera/finish.py` turns the two renders into `img/camera.jpg` and `img/camera-flash.jpg`:

    python brand/camera/render.py 1600 72 off.png off
    python brand/camera/render.py 1600 72 on.png on
    python brand/camera/finish.py off.png on.png

The quote for the lens goes in `<p id="lens-quote">` in index.html, and under `lens_quote` in i18n.js for the other languages. The white piece of the About Me puzzle shows the same quote: its English text is `lens_quote` in site.js.

projects.html ("Other projects") holds work outside the photography practice. To add one, copy a card `<div>` in that page, and add its text key to each language in i18n.js. `img/art/maze.svg` and `img/art/plot-twist.svg` are drawings made for the site, not book covers.

To change the picture of the week: add the photo to `img/`, point the three image tags in index.html and in teens.html at it (with its width and height), then update the week number (`wk`, and `WEEK` in site.js), the Look question (`looknote`, `t_look`) and the image description (`a_week`) in the pages and in i18n.js.
