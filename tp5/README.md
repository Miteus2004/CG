# CG 2024/2025

## Group T03G03

## TP 5 Notes

- **Exercise 1**: We started by creating the files `teapot.vert` and `teapot.frag` to give the teapot a texture where the part above or equal to `y = 0.5` is yellow, and the part below it is blue. Afterward, using the timestamp, we modified `teapot.vert` to animate the teapot, making it move continuously from left to right and back. Finally, we created `grayteapot.frag`, which applies a grayscale texture to the teapot.
- **Exercise 2**: We implemented the `water.vert` and `water.frag` shaders to create a dynamic water effect. The vertex shader uses a height map (`waterMap.jpg`) to displace the vertices of the plane, creating an undulating surface. The fragment shader applies a water texture (`waterTex.jpg`) to give the appearance of a realistic water surface. To animate the water, the texture coordinates are modified over time, producing a ripple effect. This effect is achieved by updating a `timeFactor` uniform in the vertex shader, which shifts the texture coordinates dynamically.

![Screenshot 1](screenshots/cg-t03g03-tp5-1.png)
![Screenshot 2](screenshots/cg-t03g03-tp5-2.png)
![Screenshot 3](screenshots/cg-t03g03-tp5-3.png)