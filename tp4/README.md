# CG 2024/2025

## Group T03G03

## TP 4 Notes

- **Exercise 1**: We implemented the texture of the tangram using the image tangram.png. Adding the coordinates of the image directly in its `initBuffers()` function with a new array, `this.texCoords`, to the figures that are only used once (`MyDiamond`, `MyParallelogram` and `MyTriangle`). While to figues that are used more than once (`MyTriangleBig` and `MyTiangleSmall`) the coordinates of the image to use are added to the array in the constructor, so we can apply different textures to the same type of figure using various types of coordinates.
- **Exercise 2**: We implemented the `MyUnitCubeQuad` class, which uses six instances of `MyQuad` to define the faces of a unit cube. Each face can have a different texture applied, passed as parameters to the constructor in the order: top (+Y), front (+Z), right (+X), back (-Z), left (-X), and bottom (-Y). For this exercise, we applied the texture `mineSide.png` to the lateral faces, `mineTop.png` to the top face, and `mineBottom.png` to the bottom face. To improve the texture quality, we used NEAREST filtering, ensuring that the textures appear sharp and detailed, even when covering a large area.

![Screenshot 1](screenshots/cg-t03g03-tp4-1.png)
![Screenshot 2](screenshots/cg-t03g03-tp4-2.png)